(()=>{var tf=Object.create;var fh=Object.defineProperty;var ef=Object.getOwnPropertyDescriptor;var nf=Object.getOwnPropertyNames;var sf=Object.getPrototypeOf,rf=Object.prototype.hasOwnProperty;var ph=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Pr=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var af=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nf(t))!rf.call(i,s)&&s!==e&&fh(i,s,{get:()=>t[s],enumerable:!(n=ef(t,s))||n.enumerable});return i};var Lr=(i,t,e)=>(e=i!=null?tf(sf(i)):{},af(t||!i||!i.__esModule?fh(e,"default",{value:i,enumerable:!0}):e,i));var Oc=Pr((g1,Xo)=>{(function(i){"use strict";let t=(l,f,g)=>l.map((v,x)=>v+f[x]*(g??1)),e=(l,f)=>l.map((g,v)=>g-f[v]),n=(l,f)=>l[0]*f[0]+l[1]*f[1]+l[2]*f[2],s=l=>{let f=Math.hypot(l[0],l[1],l[2])||1;return[l[0]/f,l[1]/f,l[2]/f]},r=(l,f)=>[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],a=(l,f,g)=>l.map((v,x)=>v+(f[x]-v)*g),o=(l,f,g)=>l+(f-l)*g,c=(l,f,g)=>Math.max(f,Math.min(g,l)),h={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(l,f,g){let v=s(a(f,s(t(l,f,.42)),g)),x=n(v,l),_=c(x,-.342,.588),w=s(r(l,[1,0,0])),S=e(v,l.map(R=>R*x)),A=n(S,w)>.02?s(S):w;return s(t(A.map(R=>R*Math.sqrt(1-_*_)),l,_))}function m(l,f){let g=l.q,v=s(g.sp),x=(W,U,H)=>{let z=[Math.cos(U),H||0,-Math.sin(U)],K=n(W,z);return s(e(z,[W[0]*K,W[1]*K,W[2]*K]))},_=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),w=x(v,g.pt||0,(g.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,v,h.lo);let A=s(g.ch),R=x(A,g.tw||0,-(g.pdrop||0)*.5),y=r(R,A),u=s(g.hd);S.che=t(S.wai,A,h.up),S.nec=t(t(S.che,s(a(A,u,.4)),h.neck),y,.008),S.hea=t(t(S.nec,u,h.head*.92),[0,0,1],.012);for(let[W,U]of[["L",1],["R",-1]]){let H=g["g"+W]||0,z=s(g["a"+W]),K=Math.max(0,z[1]+.25);S["sh"+W]=t(t(t(S.che,R,(h.sh-K*.022)*U),A,-.034+K*.05+(g.br||0)*.02),y,H),S["el"+W]=t(S["sh"+W],z,h.ua);let Z=s(g["f"+W]);S["wr"+W]=t(S["el"+W],Z,h.fa),S["fd"+W]=Z,S["ha"+W]=t(S["wr"+W],Z,.075),S["hi"+W]=t(t(S.pel,_,h.hip*U),v,-.03);let Y=s(g["t"+W]),J=s(g["s"+W]);S["kn"+W]=t(S["hi"+W],Y,h.thigh),S["an"+W]=t(S["kn"+W],J,h.shin);let lt=g["p"+W],ot=g["y"+W]||0,ut=[Math.sin(ot),0,Math.cos(ot)],mt=s(e(ut,[J[0]*n(ut,J)*.3,J[1]*n(ut,J)*.3,J[2]*n(ut,J)*.3])),ft=g["d"+W]?s(g["d"+W]):d(J,ut,c(lt,0,1)),pt=s(r([1,0,0],ft));!g["d"+W]&&pt[1]>0&&Math.abs(pt[1])>.02&&lt<.2&&pt.forEach((Ht,Ft)=>pt[Ft]=-Ht);let Ut=n(pt,J)<0?pt.map(Ht=>-Ht):pt;S["fw"+W]=ft,S["so"+W]=Ut,S["tw"+W]=g["e"+W]?s(g["e"+W]):s(t(ft,Ut,-.62*c(lt,0,1)*(J[2]<-.1&&J[1]<-.5?1:.25))),S["he"+W]=t(t(S["an"+W],ft,-.052),Ut,h.ank),S["ba"+W]=t(t(S["an"+W],ft,.098),Ut,h.ank),S["to"+W]=t(S["ba"+W],S["tw"+W],.062),S["b0"+W]=S["he"+W],S["b1"+W]=t(S["ba"+W],Ut,.004),S["b2"+W]=S["to"+W]}let p=9;for(let W of["b0L","b1L","b2L","b0R","b1R","b2R"])p=Math.min(p,S[W][1]);l.lo!=null&&(p=l.lo);let T=g.w>=0?o(S.anL[2],S.anR[2],g.w):0,M=Math.cos(l.yaw),E=Math.sin(l.yaw),I=Math.cos(l.bank||0),b=Math.sin(l.bank||0),C=W=>{let U=W[1]-p,H=W[0]*I-U*b,z=W[0]*b+U*I,K=W[2]-T;return[H*M+K*E+f[0],z,-H*E+K*M+f[2]]},N=C([0,0,0]),O=W=>e(C(W),N),D={},B=/^(so|fw|tw|fd)[LR]$/;for(let W in S)D[W]=B.test(W)?O(S[W]):C(S[W]);D.low=p,D.up=O(v),D.left=O(w),D.cu=O(A),D.cl=O(R),D.cf=O(y),D.pf=O(r(w,v)),D.hu=O(u);let k=g.hy||0,G=[Math.sin(k),0,Math.cos(k)],nt=n(u,G);return D.hf=O(s(e(G,u.map(W=>W*nt)))),D.bodyL=O([1,0,0]),D.ground=[f[0],0,f[2]],D}i.LightJoints={L:h,joints:m},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var hd=Pr((x1,qo)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof ph<"u"&&Oc();function s(r,a,o,c){let h=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,d=o||0,m=Object.assign({},h,{ch:[h.ch[0],h.ch[1],h.ch[2]-.012*d],br:.25*d});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var ud=Pr((y1,Yo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,h=.052,d=.062,m=(U,H,z)=>Math.max(H,Math.min(z,U)),l=(U,H,z)=>U+(H-U)*z,f=U=>(U=m(U,0,1),U*U*(3-2*U)),g=U=>(U%1+1)%1,v=U=>{let H=Math.hypot(...U)||1;return U.map(z=>z/H)},x=(U,H,z)=>v(U.map((K,Z)=>l(K,H[Z],z)));function _(U,H){let z=0;for(;z<U.length-2&&U[z+1][0]<=H;)z++;let K=U[z],Z=U[z+1],Y=U[z-1]||[2*K[0]-Z[0],K[1]],J=U[z+2]||[2*Z[0]-K[0],Z[1]],lt=Z[0]-K[0],ot=m((H-K[0])/lt,0,1),ut=(Z[1]-Y[1])/(Z[0]-Y[0])*lt,mt=(J[1]-K[1])/(J[0]-K[0])*lt,ft=ot*ot,pt=ft*ot;return(2*pt-3*ft+1)*K[1]+(pt-2*ft+ot)*ut+(-2*pt+3*ft)*Z[1]+(pt-ft)*mt}let w={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=U=>Math.min(.62+.205*U,1.6+.051*U),A=U=>Math.min(.95,.59+.055*U),R=5.4,y=(n+s)*.997,u=64,p=.17,T=-.27,M=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function E(U,H){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},w,U),size:H||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:p,b:2,g:!0},R:{z:T,b:22,g:!0}}}}function I(U,H){let z=M[0],K=M[1],Z=f(H),Y=l(z.px,K.px,Z);U.on=!1,U.set=Z,U.f.L.z=p-Y,U.f.R.z=T-Y,U.slope=0,U.load=1,U.f.L.b=l(z.bL,K.bL,Z),U.f.R.b=l(z.bR,K.bR,Z),U.px=Y*U.size}function b(U){U.on=!0,U.t=0,U.ph=.5,U.acc=.9,U.f.L.g=!0,U.f.R.g=!1,U.f.L.len=U.f.L.z+.5,U.f.L.z0=U.f.L.z,U.f.R.u0=.5,U.f.L.b0=null}let C=(U,H,z,K)=>4+1.55*Math.max(0,U-5.5)+Math.atan(H/c)/t+Math.atan(.0049*z*Math.abs(z)/c)/t+K*(K>0?26:17),N=U=>-.05-.27*Math.max(0,U.acc)+.16*Math.max(0,-U.acc)+(U.CL||A(U.v))*.47,O=U=>f(Math.max(0,U.acc)/.5),D=3.9;function B(U,H,z){let K=Math.max(0,H.v)/U.size;U.t+=z,U.v=K,U.acc+=(m((H.a||0)/R,-.6,1)-U.acc)*(1-Math.exp(-z/.1)),U.slope+=((H.slope||0)-U.slope)*(1-Math.exp(-z/.15)),U.tired=H.tired||0;let Z=U.slope;U.SL=l(S(K),Math.min(S(K),Math.max(.6,K/D)),U.on?O(U):0)*U.st.len*(1-.6*Z)*(1-.22*m((Math.abs(H.bend||0)-.35)/.65,0,1)),U.CL=A(K)*(1+1.2*Z)*(1+.1*U.tired),U.sd=m(U.CL/(2*U.SL),.12,.42);let Y=K*z,J=U.ph;U.hit="";let lt=H.hop;if(U.pre=0,U.leap){let ot=U.leap;U.sd=ot.c2/2,U.ph+=z*(1-ot.c2)/2/ot.tf,Math.floor(U.ph*2)>ot.n&&(U.leap=null,U.abs=1,U.absT=ot.tf)}else{let ot=m(U.sd*2,.05,.98),ut=g(U.ph*2);if(U.abs&&ut>ot&&(U.abs=0),lt&&lt.id!==U.did&&U.on){let ft=lt.d/U.size,pt=g(ot-ut),Ut=Math.max(0,Math.round(ft/U.SL-pt)),Ht=(pt+Ut)*U.SL;Ht>.12&&(U.SL*=m(ft/Ht,.84,1.18)),Ut===0&&ut<ot&&(U.pre=1,U.preT=lt.tf)}U.ph+=Y/(2*U.SL);let mt=g(U.ph*2);U.pre&&mt>=ot&&(U.leap={tf:lt.tf,c2:ot,n:Math.floor(U.ph*2)},U.did=lt.id,U.pre=0)}for(let ot of["R","L"]){let ut=ot==="R"?0:.5,mt=g(U.ph+ut),ft=g(J+ut),pt=U.f[ot];mt<ft&&(pt.g=!0,pt.out=!1,pt.z=N(U),pt.z0=pt.z,pt.len=U.CL,U.hit=ot==="R"?"right":"left",U.n++),pt.g&&(pt.z-=Y,pt.s=m((pt.z0-pt.z)/pt.len,0,1),(pt.out||pt.z<=pt.z0-pt.len||mt>=Math.max(U.sd,.44))&&(pt.g=!1,pt.u0=Math.min(mt,.6)))}}let k=(U,H)=>(H*15+4*(1-f(U/.25)))*(1-f((U-.3)/.2))+(58+8*H)*Math.pow(f((U-.34)/.86),1.05);function G(U,H,z,K,Z){let Y=Math.atan(Z||0);K-=U*(Z||0);let J,lt,ot,ut;do J=H*t-Y,lt=U-o*Math.cos(J)+a*Math.sin(J)-z,ot=K-(o*Math.sin(J)+a*Math.cos(J)+.004),ut=Math.hypot(lt,ot),H+=.4;while(ut>y&&lt<0&&H<u);let mt=ut>y;return ut=m(ut,.3,y),{th:(Math.atan2(lt,ot)+Math.acos(m((n*n+ut*ut-s*s)/(2*n*ut),-1,1)))/t,out:mt,kn:180-Math.acos(m((n*n+s*s-ut*ut)/(2*n*s),-1,1))/t,b:J}}function nt(U,H){H=H||{};let z=U.st,K=U.v,Z=Math.max(0,U.acc),Y=Math.max(0,-U.acc),J=H.tired||0,lt=U.on&&H.dig||0,ot=lt*(1-J*.28),ut=O(U),mt=U.on?f((lt-.62)/.34)*(1-J*.25)*(1-.6*ut):0,ft=H.br||0,pt=U.slope,Ut=U.sd,Ht=m(K/6.5,0,1.1),Ft=g(U.ph),fe=M[0],ne=M[1],Re=z.rd||{},ve=It=>l(fe[It],ne[It]+(Re[It]||0),U.set),xe=U.on?f(U.t/.42):0,q=Math.cos(e*2*Ft),oe=U.on?m(.35+K/4,0,1):0,Zt=C(K*U.size,U.acc*R*U.size,H.wind==null?K*U.size:H.wind,pt)+z.lean+15*ut+2.2*q*Ht,Kt=Zt*.93-3*q*Ht+J*4+ot*1.5-ft*2.2,_t=Math.min(Zt*.42,22)-4+J*2.5*(1+Math.sin(e*2*Ft)*.8)-ft*1.5*(lt+J)+z.head,pe=.17*oe*z.twist*Math.cos(e*(Ft-.8))*(1+Z*.5+ot*.2),Ot=-pe*(1.75+.95*ot+.45*mt+.4*J),Bt=U.SL/Math.max(1.2,K),F=g(Ft*2),P=m(Ut*2,.05,.98),j=Bt*P,dt=U.leap?U.leap.tf:Bt-j,at=U.leap?Math.sin(Math.PI*m((F-P)/(1-P),0,1)):0,yt=c*dt/2,vt=.835-.085*Z-.012*J,st=(F-P)/(1-P)*dt,rt=It=>Math.min(.1,c*It/2*j/Math.PI*1.1),xt=Math.min(.05,yt*j/Math.PI*1.25+.006)*z.bounce*(1+J*.3),Rt=f(F/P),V=U.pre?l(xt,Math.max(xt,rt(U.preT)),Rt):U.abs?l(Math.max(xt,rt(U.absT)),xt,Rt):xt,it=Math.sin(Math.PI*m(F/P,0,1));U.load=U.on?F<P?1+V*Math.pow(Math.PI/j,2)/c*it:0:1;let ht=F<P?vt-V*it:vt+(yt*st-c*st*st/2)*(U.leap?1:z.bounce);Zt+=3*at,Kt-=2*at,xe<1&&(Zt=l(ve("sp"),Zt,xe),Kt=l(ve("ch"),Kt,xe),_t=l(ve("hd"),_t,xe),pe=l(ve("pt"),pe,xe),Ot=l(ve("tw"),Ot,xe),ht=l(ve("Y"),ht,xe));let gt=F<P?Math.sin(Math.PI*F/P):0,bt=Ft<.5?-1:1,wt=bt*(.022*gt*Ht+.03*J*Math.sin(Math.PI*F))*xe,kt=bt*.07*gt*Ht*xe,ct={w:-1,hy:0,ph:Ft,amp:1,roll:0,pt:pe,tw:Ot,pdrop:kt,px:U.on?0:U.px||0},Xt=(It,ie)=>[It,-Math.cos(ie),Math.sin(ie)],Dt=(25+5.6*Math.min(K,7.6))*z.knee*(1-J*.13)+Z*6+ot*(19-15*ut)+mt*9+pt*90,Tt=(52+10*Math.min(K,7.4))*z.kick*(1-J*.07)-Z*24+ot*8+mt*6;for(let[It,ie,en]of[["R",-1,0],["L",1,.5]]){let le=U.f[It],Ci=g(Ft+en),qi=[Math.sin(ie*.05),0,Math.cos(.05)],Yi=-.03*Math.sin(Zt*t)-Math.sin(pe)*r*ie,Zi=ht-.03*Math.cos(Zt*t),Ue,an,on;ct["y"+It]=ie*.05;let $i=Ce=>[qi[0]*Math.cos(Ce),-Math.sin(Ce),Math.cos(Ce)];if(le.g){U.on&&(le.b=U.n<1&&It==="L"?l(le.b0=le.b0==null?le.b:le.b0,62,f((le.s||0)/.95)):k(le.s||0,Z)+60*pt*(1-f((le.s||0)/.3)));let Ce=G(le.z,le.b,Yi,Zi,pt);Ue=Ce.th,an=Ce.kn,on=$i(Ce.b),le.th=Ue,le.kn=an,le.ba=Ce.b,le.out=Ce.out&&U.on&&le.z<0,ct["e"+It]=[qi[0],pt-.02,1],ct["p"+It]=m(Ce.b/1.1,0,1)}else{let Ce=le.u=m((Ci-(le.u0||0))/(1-(le.u0||0)),0,1),L=.17*oe*z.twist*Math.cos(e*(en-.8+(ie<0,0)))*(1+Z*.5),X=G(N(U),k(0,Z)+60*pt,-.03*Math.sin(Zt*t)-Math.sin(L)*r*ie,vt-.03,pt),et={th:le.th,kn:le.kn};if(et.th==null){let qt=G(le.z,le.b,Yi,Zi,pt);et.th=le.th=qt.th,et.kn=le.kn=qt.kn}let Q=Math.max(Dt,X.th+8),tt=Math.max(Tt,et.kn+10);Ue=_([[-.1,et.th+7],[0,et.th],[.1,et.th+1-6*mt],[.3,l(et.th,Q,.36-.05*mt)],[.55,Q*.94],[.68,Q],[.84,l(Q,X.th,.45)],[1,X.th],[1.1,X.th-9]],Ce),an=_([[-.1,et.kn-4],[0,et.kn],[.14,l(et.kn,tt,.6-.12*mt)],[.36,tt],[.56,tt*.9],[.76,l(tt,X.kn,.55)],[.92,Math.max(9,l(tt,X.kn,.97))],[1,X.kn],[1.1,X.kn+6]],Ce),at&&(Ci>.5?(Ue+=20*at,an=Math.max(8,an-6*at)):(Ue-=9*at,an+=16*at));let Mt=le.ba==null?le.b*t:le.ba,Ct=X.b,St=.045*Math.sin(Math.PI*m(Ce,0,1)),At=0,Nt,zt;do{let qt=(Ue-an)*t,Pt=qt+(88-36*Math.exp(-Ce*9))*t;on=x(x([qi[0]*.8,-Math.cos(Pt),Math.sin(Pt)],$i(Mt),1-f(Ce/.22)),$i(Ct),f((Ce-.66)/.34)),zt=x([qi[0],pt-.02,1],on,f(Ce/.16));let $t=Zi-n*Math.cos(Ue*t)-s*Math.cos(qt),Me=Math.hypot(on[0],on[2]),he=-a*Me*(on[2]<0?-1:1);Nt=Math.min($t+he-h*on[1],$t+he+o*on[1],$t+he+o*on[1]+d*zt[1])-St-pt*(Yi+n*Math.sin(Ue*t)+s*Math.sin(qt)),Nt<0&&(Ue+=Math.min(3,-Nt*90),an+=Math.min(6,-Nt*180))}while(Nt<-.001&&++At<14);ct["p"+It]=.2,ct["e"+It]=zt}ct["d"+It]=on,ct["t"+It]=Xt(-ie*.05+ie*.03*J,Ue*t),ct["s"+It]=Xt(-ie*.015,(Ue-an)*t);let li=Math.cos(e*(Ci-.29)),mn=li*(1+.3*ot*(1-li*li)),Ii=-ie*(H.bend||0),Pi=(14+26*Ht+Z*15+ot*25+mt*12)*z.arm*(1-J*.16)*(Ii>0?1+.22*Ii:1+.32*Ii),Ds=W(U,It),qn=-13-27*ut+Pi*(1-.24*ut)*mn+(mn>0?3:0)-4*ot,Ki=93+z.elbow+(11+24*ot)*Math.max(0,mn)+11*Math.min(0,mn)-14*Math.exp(-Math.pow((mn+.1)/.35,2))-J*6-ot*10*Math.max(0,-mn),Ns=.16+.12*Math.max(0,-mn)+J*.16+z.out+.12*Math.max(0,Ii)+.2*at,Ji=U.on?f(U.t/.3):0;qn=l(Ds[0],qn,Ji),Ns=l(Ds[1],Ns,Ji),Ki=l(Ds[2],Ki,Ji);let Cr=(qn+Ki)*t;qn*=t,ct["a"+It]=[ie*Ns,-Math.cos(qn),Math.sin(qn)],ct["f"+It]=[-ie*l(.05,.42,m(.5+mn*.5,0,1))*l(.3,1,Ji),-Math.cos(Cr),Math.sin(Cr)],ct["g"+It]=mn*.03*Ht}return ct.br=ft*.9+J*.7+lt*.25,ct.lo=-ht,ct.sp=[wt,Math.cos(Zt*t),Math.sin(Zt*t)],ct.ch=[-wt*.7+(H.turn||0),Math.cos(Kt*t),Math.sin(Kt*t)],ct.hd=[wt*.3+Math.sin(e*Ft)*(.03*J+.05*J*lt),Math.cos(_t*t),Math.sin(_t*t)],ct}let W=(U,H)=>M[0].arm["a"+H].map((z,K)=>l(z,M[1].arm["a"+H][K]+(U.st.rd&&K!==1?K?U.st.rd.el||0:(H==="L"?-1:1)*(U.st.rd.arm||0):0),U.set));i.LightStride={create:E,stand:I,go:b,step:B,pose:nt,STYLE:w,AMAX:R,stepLen:S,contact:A,lean:C},typeof Yo<"u"&&Yo.exports&&(Yo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var dd=Pr((v1,Zo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,h=(n+s)*.999,d=.62,m=(p,T,M)=>Math.max(T,Math.min(M,p)),l=(p,T,M)=>p+(T-p)*M,f=p=>(p=m(p,0,1),p*p*(3-2*p)),g=p=>(p%1+1)%1;function v(p,T){let M=0;for(;M<p.length-2&&p[M+1][0]<=T;)M++;let E=p[M],I=p[M+1],b=p[M-1]||[2*E[0]-I[0],E[1]],C=p[M+2]||[2*I[0]-E[0],I[1]],N=I[0]-E[0],O=m((T-E[0])/N,0,1),D=(I[1]-b[1])/(I[0]-b[0])*N,B=(C[1]-E[1])/(C[0]-E[0])*N,k=O*O,G=k*O;return(2*G-3*k+1)*E[1]+(G-2*k+O)*D+(-2*G+3*k)*I[1]+(G-k)*B}let x={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},_=p=>.36+.24*p,w=(p,T)=>({ph:.1,k:0,v:0,SL:.6,size:T||1,st:Object.assign({},x,p),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(p,T,M,E){T=Math.max(0,T)/p.size,p.v=T,p.k+=((T>.12?1:0)-p.k)*(1-Math.exp(-M/.22)),p.slope+=((E||0)-p.slope)*(1-Math.exp(-M/.3)),p.SL=_(T)*p.st.len*(1-.5*Math.abs(p.slope));let I=p.ph;p.ph+=T*M/(2*p.SL),p.hit="";for(let[b,C]of[["right",0],["left",.5]])g(p.ph+C)<g(I+C)&&(p.hit=b)}let A=p=>p<.09?-17*(1-f(p/.09)):p<.36?0:52*Math.pow(f((p-.36)/.36),1.15);function R(p,T){let M=T*t;return M<0?[p-c+c*Math.cos(M)+a*Math.sin(M),a*Math.cos(M)-c*Math.sin(M)]:[p+o-o*Math.cos(M)+a*Math.sin(M),o*Math.sin(M)+a*Math.cos(M)]}function y(p,T,M,E){let I=p-M,b=E-T,C=Math.hypot(I,b);return C=m(C,.3,h),{th:(Math.atan2(I,b)+Math.acos(m((n*n+C*C-s*s)/(2*n*C),-1,1)))/t,kn:180-Math.acos(m((n*n+s*s-C*C)/(2*n*s),-1,1))/t}}function u(p,T){let M=p.st,E=p.k,I=g(p.ph),b=2*p.SL,C=p.slope,N=Math.cos(e*I),O=T||0,D=l(.862,.853+.021*M.bounce*Math.cos(e*2*(I-.31))-Math.max(0,C)*.05,E),B=.085*M.twist*E*Math.cos(e*(I-.98)),k=-B*.9,G=M.sp+2.2*E+C*40,nt=G*.6-1.2*O,W=-.017*E*Math.sin(e*(I+0)),U=.05*E*Math.sin(e*(I-.04)),H={w:-1,hy:0,ph:I,amp:1,roll:0,pt:B,tw:k,pdrop:-U,px:0},z=(J,lt)=>[J,-Math.cos(lt),Math.sin(lt)],K=D-.03,Z=.5*d*b*.98;p.load=1;for(let[J,lt,ot]of[["R",-1,0],["L",1,.5]]){let ut=g(I+ot),mt=-Math.sin(B)*r*lt-.03*Math.sin(G*t),ft=p.f[J],pt,Ut,Ht,Ft=q=>{let oe=A(q),Zt=R(Z-q*b-.035,oe),Kt=C*Zt[0];return Object.assign(y(Zt[0],Zt[1]+Kt,mt,K),{b:oe})};if(ft.g=ut<d,ut<d){let q=Ft(ut);pt=q.th,Ut=q.kn,Ht=q.b,ft.s=ut/d}else{let q=(ut-d)/(1-d),oe=Ft(d),Zt=Ft(d-.03),Kt=Ft(0),_t=R(Z-.035,-17),pe=(oe.kn-Zt.kn)/.03*(1-d),Ot=(oe.th-Zt.th)/.03*(1-d),Bt=Math.max(60,oe.kn+14)+Math.max(0,C)*90;Ut=v([[-.12,oe.kn-pe*.12],[0,oe.kn],[.32,Bt],[.55,Bt*.78],[.8,l(Bt,Kt.kn,.72)],[1,Kt.kn],[1.1,Kt.kn+2]],q),pt=v([[-.12,oe.th-Ot*.12],[0,oe.th],[.32,l(oe.th,Kt.th+6,.62)],[.62,Kt.th+6+Math.max(0,C)*60],[.85,Kt.th+3],[1,Kt.th],[1.1,Kt.th-2]],q),Ht=l(l(oe.b,4,f(q/.5)),-17,f((q-.45)/.5)),ft.s=1,ft.u=q}let fe=y(-.02+lt*.012,a,mt,K);pt=l(fe.th,pt,E),Ut=l(fe.kn,Ut,E),Ht=l(0,Ht,E);let ne=Ht*t-Math.atan(C)*(ut<d?1:.5);H["t"+J]=z(lt*l(.03,-.045,E)-W*.4,pt*t),H["s"+J]=z(lt*-.012*E-W*.4,(pt-Ut)*t),H["d"+J]=[Math.sin(lt*.09)*Math.cos(ne),-Math.sin(ne),Math.cos(ne)];{let q=ut<d?1-f((Ht-2)/-6):1-f((ut-d)/.12),oe=H["d"+J];H["e"+J]=[l(oe[0],lt*.09,q),l(oe[1],C,q),l(oe[2],1,q)]}H["p"+J]=0,H["y"+J]=lt*.09;let Re=Math.cos(e*(ut-.52)),ve=(Re>0?17:21)*Re*M.arm*E-3,xe=14+M.elbow+(Re>0?17:5)*Re*E*M.arm+3;H["a"+J]=[lt*(.15+M.out),-Math.cos(ve*t),Math.sin(ve*t)],H["f"+J]=[lt*-.02,-Math.cos((ve+xe)*t),Math.sin((ve+xe)*t)],H["g"+J]=.01*Re*E}H.br=O*.35,H.lo=-D,H.sp=[W,Math.cos(G*t),Math.sin(G*t)],H.ch=[-W*.9,Math.cos(nt*t),Math.sin(nt*t)];let Y=M.hd+1.2*E*Math.cos(e*2*(I-.1));return H.hd=[W*.3,Math.cos(Y*t),Math.sin(Y*t)],H}i.LightGait={create:w,step:S,pose:u,stepLen:_,SD:d},typeof Zo<"u"&&Zo.exports&&(Zo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Hh=0,Ol=1,Wh=2;var ar=1,Xh=2,Ms=3,vi=0,Le=1,ze=2,Vi=0,Ss=1,Bl=2,zl=3,kl=4,Ha=5;var Gi=100,qh=101,Yh=102,Zh=103,$h=104,Wa=200,Xa=201,Kh=202,Jh=203,Vl=204,Gl=205,qa=206,Ya=207,jh=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,la=0,ca=1,ha=2,ds=3,ua=4,da=5,fs=6,fa=7,Hl=0,ru=1,au=2,kn=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,$l=6,Kl=7;var Jl=300,ei=301,Mi=302,or=303,lr=304,pa=1e3,Fn=1001,ma=1002,be=1003,Za=1004;var jl=1005;var tn=1006,ou=1007;var ni=1008;var dn=1009,Ql=1010,tc=1011,bs=1012,$a=1013,En=1014,_n=1015,Rn=1016,Ka=1017,Ja=1018,Hi=1020,ec=35902,nc=35899,ic=1021,sc=1022,Cn=1023,Bn=1026,Vn=1027,rc=1028,ja=1029,Si=1030,Qa=1031;var to=1033,cr=33776,hr=33777,ur=33778,dr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,fr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,_o=37814,yo=37815,vo=37816,Mo=37817,So=37818,bo=37819,wo=37820,To=37821,Ao=36492,Eo=36494,Ro=36495,Co=36283,Io=36284,pr=36285,Po=36286;var ks=2300,ga=2301,aa=2302,Pl=2303,Ll=2400,Dl=2401,Nl=2402;var lu=3200;var ac=0,cu=1,In="",je="srgb",Vs="srgb-linear",Gs="linear",ue="srgb";var oa=7680;var hu=519,uu=512,du=513,fu=514,oc=515,pu=516,mu=517,lc=518,cc=519,gu=35044,hc=35048;var uc="300 es",xn=2e3,Hs=2001;function of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lf.Float16Array=Float16Array);function cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=Ws("canvas");return i.style.display="block",i}var mh={},ps=null;function dc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function _u(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=_u(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=_u(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function On(...i){let t=i.join(" ");t in mh||(mh[t]=!0,Vt(...i))}function yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vu={[la]:la,[ha]:fs,[ua]:ua,[ds]:da,[ca]:ca,[fs]:ha,[fa]:fa,[da]:ds},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,xa=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function hf(i,t){return(i%t+t)%t}function ll(i,t,e){return(1-e)*i+e*t}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function df(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var Qt=_c,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],d=n[s+2],m=n[s+3],l=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(m!==v||c!==l||h!==f||d!==g){let x=c*l+h*f+d*g+m*v;x<0&&(l=-l,f=-f,g=-g,v=-v,x=-x);let _=1-o;if(x<.9995){let w=Math.acos(x),S=Math.sin(w);_=Math.sin(_*w)/S,o=Math.sin(o*w)/S,c=c*_+l*o,h=h*_+f*o,d=d*_+g*o,m=m*_+v*o}else{c=c*_+l*o,h=h*_+f*o,d=d*_+g*o,m=m*_+v*o;let w=1/Math.sqrt(c*c+h*h+d*d+m*m);c*=w,h*=w,d*=w,m*=w}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],d=n[s+3],m=r[a],l=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+d*m+c*f-h*l,t[e+1]=c*g+d*l+h*m-o*f,t[e+2]=h*g+d*f+o*l-c*m,t[e+3]=d*g-o*m-c*l-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),d=o(s/2),m=o(r/2),l=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=l*d*m+h*f*g,this._y=h*f*m-l*d*g,this._z=h*d*g+l*f*m,this._w=h*d*m-l*f*g;break;case"YXZ":this._x=l*d*m+h*f*g,this._y=h*f*m-l*d*g,this._z=h*d*g-l*f*m,this._w=h*d*m+l*f*g;break;case"ZXY":this._x=l*d*m-h*f*g,this._y=h*f*m+l*d*g,this._z=h*d*g+l*f*m,this._w=h*d*m-l*f*g;break;case"ZYX":this._x=l*d*m-h*f*g,this._y=h*f*m+l*d*g,this._z=h*d*g-l*f*m,this._w=h*d*m+l*f*g;break;case"YZX":this._x=l*d*m+h*f*g,this._y=h*f*m+l*d*g,this._z=h*d*g-l*f*m,this._w=h*d*m-l*f*g;break;case"XZY":this._x=l*d*m-h*f*g,this._y=h*f*m-l*d*g,this._z=h*d*g+l*f*m,this._w=h*d*m+l*f*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],d=e[6],m=e[10],l=n+o+m;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+s*h-r*c,this._y=s*d+a*c+r*o-n*h,this._z=r*d+a*h+n*c-s*o,this._w=a*d-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);c=Math.sin(c*h)/d,e=Math.sin(e*h)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),d=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+c*h+a*m-o*d,this.y=n+c*d+o*h-r*m,this.z=s+c*m+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var $=yc,cl=new $,gh=new nn,vc=class vc{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],d=n[4],m=n[7],l=n[2],f=n[5],g=n[8],v=s[0],x=s[3],_=s[6],w=s[1],S=s[4],A=s[7],R=s[2],y=s[5],u=s[8];return r[0]=a*v+o*w+c*R,r[3]=a*x+o*S+c*y,r[6]=a*_+o*A+c*u,r[1]=h*v+d*w+m*R,r[4]=h*x+d*S+m*y,r[7]=h*_+d*A+m*u,r[2]=l*v+f*w+g*R,r[5]=l*x+f*S+g*y,r[8]=l*_+f*A+g*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],m=d*a-o*h,l=o*c-d*r,f=h*r-a*c,g=e*m+n*l+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=m*v,t[1]=(s*h-d*n)*v,t[2]=(o*n-s*a)*v,t[3]=l*v,t[4]=(d*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var Wt=vc,hl=new Wt,xh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var te=ff();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=Ws("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pf=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var mf=0,dl=new $,$e=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=tn,a=ni,o=Cn,c=dn,h=i.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=mr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Jl;$e.DEFAULT_ANISOTROPY=1;var Mc=class Mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],m=c[8],l=c[1],f=c[5],g=c[9],v=c[2],x=c[6],_=c[10];if(Math.abs(d-l)<.01&&Math.abs(m-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+l)<.1&&Math.abs(m+v)<.1&&Math.abs(g+x)<.1&&Math.abs(h+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,A=(f+1)/2,R=(_+1)/2,y=(d+l)/4,u=(m+v)/4,p=(g+x)/4;return S>A&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=u/n):A>R?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=p/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=u/r,s=p/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-g)*(x-g)+(m-v)*(m-v)+(l-d)*(l-d));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(m-v)/w,this.z=(l-d)/w,this.w=Math.acos((h+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mc.prototype.isVector4=!0;var se=Mc,ya=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,a,o,c,h,d,m,l,f,g,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,d,m,l,f,g,v,x)}set(t,e,n,s,r,a,o,c,h,d,m,l,f,g,v,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=h,_[6]=d,_[10]=m,_[14]=l,_[3]=f,_[7]=g,_[11]=v,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let l=a*d,f=a*m,g=o*d,v=o*m;e[0]=c*d,e[4]=-c*m,e[8]=h,e[1]=f+g*h,e[5]=l-v*h,e[9]=-o*c,e[2]=v-l*h,e[6]=g+f*h,e[10]=a*c}else if(t.order==="YXZ"){let l=c*d,f=c*m,g=h*d,v=h*m;e[0]=l+v*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=f*o-g,e[6]=v+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*d,f=c*m,g=h*d,v=h*m;e[0]=l-v*o,e[4]=-a*m,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*d,e[9]=v-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*d,f=a*m,g=o*d,v=o*m;e[0]=c*d,e[4]=g*h-f,e[8]=l*h+v,e[1]=c*m,e[5]=v*h+l,e[9]=f*h-g,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,f=a*h,g=o*c,v=o*h;e[0]=c*d,e[4]=v-l*m,e[8]=g*m+f,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=f*m+g,e[10]=l-v*m}else if(t.order==="XZY"){let l=a*c,f=a*h,g=o*c,v=o*h;e[0]=c*d,e[4]=-m,e[8]=h*d,e[1]=l*m+v,e[5]=a*d,e[9]=f*m-g,e[2]=g*m-f,e[6]=o*d,e[10]=v*m+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gf,t,xf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),hi.crossVectors(n,ln),hi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),hi.crossVectors(n,ln)),hi.normalize(),Dr.crossVectors(ln,hi),s[0]=hi.x,s[4]=Dr.x,s[8]=ln.x,s[1]=hi.y,s[5]=Dr.y,s[9]=ln.y,s[2]=hi.z,s[6]=Dr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],d=n[1],m=n[5],l=n[9],f=n[13],g=n[2],v=n[6],x=n[10],_=n[14],w=n[3],S=n[7],A=n[11],R=n[15],y=s[0],u=s[4],p=s[8],T=s[12],M=s[1],E=s[5],I=s[9],b=s[13],C=s[2],N=s[6],O=s[10],D=s[14],B=s[3],k=s[7],G=s[11],nt=s[15];return r[0]=a*y+o*M+c*C+h*B,r[4]=a*u+o*E+c*N+h*k,r[8]=a*p+o*I+c*O+h*G,r[12]=a*T+o*b+c*D+h*nt,r[1]=d*y+m*M+l*C+f*B,r[5]=d*u+m*E+l*N+f*k,r[9]=d*p+m*I+l*O+f*G,r[13]=d*T+m*b+l*D+f*nt,r[2]=g*y+v*M+x*C+_*B,r[6]=g*u+v*E+x*N+_*k,r[10]=g*p+v*I+x*O+_*G,r[14]=g*T+v*b+x*D+_*nt,r[3]=w*y+S*M+A*C+R*B,r[7]=w*u+S*E+A*N+R*k,r[11]=w*p+S*I+A*O+R*G,r[15]=w*T+S*b+A*D+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],d=t[2],m=t[6],l=t[10],f=t[14],g=t[3],v=t[7],x=t[11],_=t[15],w=c*f-h*l,S=o*f-h*m,A=o*l-c*m,R=a*f-h*d,y=a*l-c*d,u=a*m-o*d;return e*(v*w-x*S+_*A)-n*(g*w-x*R+_*y)+s*(g*S-v*R+_*u)-r*(g*A-v*y+x*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],d=t[10];return e*(a*d-o*h)-n*(r*d-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],m=t[9],l=t[10],f=t[11],g=t[12],v=t[13],x=t[14],_=t[15],w=e*o-n*a,S=e*c-s*a,A=e*h-r*a,R=n*c-s*o,y=n*h-r*o,u=s*h-r*c,p=d*v-m*g,T=d*x-l*g,M=d*_-f*g,E=m*x-l*v,I=m*_-f*v,b=l*_-f*x,C=w*b-S*I+A*E+R*M-y*T+u*p;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(o*b-c*I+h*E)*N,t[1]=(s*I-n*b-r*E)*N,t[2]=(v*u-x*y+_*R)*N,t[3]=(l*y-m*u-f*R)*N,t[4]=(c*M-a*b-h*T)*N,t[5]=(e*b-s*M+r*T)*N,t[6]=(x*A-g*u-_*S)*N,t[7]=(d*u-l*A+f*S)*N,t[8]=(a*I-o*M+h*p)*N,t[9]=(n*M-e*I-r*p)*N,t[10]=(g*y-v*A+_*w)*N,t[11]=(m*A-d*y-f*w)*N,t[12]=(o*T-a*E-c*p)*N,t[13]=(e*E-n*T+s*p)*N,t[14]=(v*S-g*R-x*w)*N,t[15]=(d*R-m*S+l*w)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,d*o+n,d*c-s*a,0,h*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,d=a+a,m=o+o,l=r*h,f=r*d,g=r*m,v=a*d,x=a*m,_=o*m,w=c*h,S=c*d,A=c*m,R=n.x,y=n.y,u=n.z;return s[0]=(1-(v+_))*R,s[1]=(f+A)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-A)*y,s[5]=(1-(l+_))*y,s[6]=(x+w)*y,s[7]=0,s[8]=(g+S)*u,s[9]=(x-w)*u,s[10]=(1-(l+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),c=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let h=1/a,d=1/o,m=1/c;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=m,Sn.elements[9]*=m,Sn.elements[10]*=m,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=xn,c=!1){let h=this.elements,d=2*r/(e-t),m=2*r/(n-s),l=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===xn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=m,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=xn,c=!1){let h=this.elements,d=2/(e-t),m=2/(n-s),l=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===xn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=m,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var de=Ga,Qi=new $,Sn=new de,gf=new $(0,0,0),xf=new $(1,1,1),hi=new $,Dr=new $,ln=new $,yh=new de,vh=new nn,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],d=s[9],m=s[2],l=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_f=0,Mh=new $,ts=new nn,Yn=new de,Nr=new $,Us=new $,yf=new $,vf=new nn,Sh=new $(1,0,0),bh=new $(0,1,0),wh=new $(0,0,1),Th={type:"added"},Mf={type:"removed"},es={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,sn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new pi,n=new nn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Wt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Us,Nr,this.up):Yn.lookAt(Nr,Us,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),es.child=t,this.dispatchEvent(es),es.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let m=c[h];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),m=a(t.shapes),l=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let h in o){let d=o[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=t}};sn.DEFAULT_UP=new $(0,1,0);var He=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),_=this._getHandJoint(h,v);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let d=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],l=d.position.distanceTo(m.position),f=.02,g=.005;h.inputState.pinching&&l>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=hf(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return te.workingToColorSpace(Ze.copy(this),t),Math.round(ee(Ze.r*255,0,255))*65536+Math.round(ee(Ze.g*255,0,255))*256+Math.round(ee(Ze.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,d=(o+a)/2;if(o===a)c=0,h=0;else{let m=a-o;switch(h=d<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=je){te.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(Ni),bn.s===0&&(bn.h=Ni.h),Ni.s===0&&(Ni.h=bn.h);let n=ll(bn.h,Ni.h,e),s=ll(bn.s,Ni.s,e),r=ll(bn.l,Ni.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Jt;Jt.NAMES=Mu;var Ys=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wn=new $,Zn=new $,xl=new $,$n=new $,ns=new $,is=new $,Ah=new $,_l=new $,yl=new $,vl=new $,Ml=new se,Sl=new se,bl=new se,Zs=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Zn.subVectors(n,e),xl.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(Zn),c=wn.dot(xl),h=Zn.dot(Zn),d=Zn.dot(xl),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let l=1/m,f=(h*c-o*d)*l,g=(a*d-o*c)*l;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Zn.subVectors(t,e),wn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),_l.subVectors(t,n);let c=ns.dot(_l),h=is.dot(_l);if(c<=0&&h<=0)return e.copy(n);yl.subVectors(t,s);let d=ns.dot(yl),m=is.dot(yl);if(d>=0&&m<=d)return e.copy(s);let l=c*m-d*h;if(l<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(ns,a);vl.subVectors(t,r);let f=ns.dot(vl),g=is.dot(vl);if(g>=0&&f<=g)return e.copy(r);let v=f*h-c*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(is,o);let x=d*g-f*m;if(x<=0&&m-d>=0&&f-g>=0)return Ah.subVectors(r,s),o=(m-d)/(m-d+(f-g)),e.copy(s).addScaledVector(Ah,o);let _=1/(x+v+l);return a=v*_,o=l*_,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fs),Fr.subVectors(this.max,Fs),ss.subVectors(t.a,Fs),rs.subVectors(t.b,Fs),as.subVectors(t.c,Fs),!wl(bf,ss,rs,as,Fr)))return!1;ui.subVectors(rs,ss),di.subVectors(as,rs),Ui.subVectors(ss,as);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return wl(e,ss,rs,as,Fr)?(Or.crossVectors(ui,di),e=[Or.x,Or.y,Or.z],wl(e,ss,rs,as,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new $,new $,new $,new $,new $,new $,new $,new $],Tn=new $,Ur=new mi,ss=new $,rs=new $,as=new $,ui=new $,di=new $,Ui=new $,Fs=new $,Fr=new $,Or=new $,Fi=new $,bf=[1,0,0,0,1,0,0,0,1];function wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=t.dot(Fi),h=e.dot(Fi),d=n.dot(Fi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}var Pe=new $,Br=new Qt,wf=0,Oe=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):df(t,this.array)}};var $s=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tf=new mi,Os=new $,Tl=new $,zi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Tl)),this.expandByPoint(Os.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Af=0,gn=new de,Al=new sn,os=new $,cn=new mi,Bs=new mi,Nn=new $,zr=new $,kr=new $,We=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?Ks:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,cn.min),kr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(cn.min,Bs.min),kr.addVectors(cn.max,Bs.max),cn.expandByPoint(zr),cn.expandByPoint(kr)):(cn.expandByPoint(Bs.min),cn.expandByPoint(Bs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Nn.fromBufferAttribute(o,h),c&&(os.fromBufferAttribute(t,h),Nn.add(os)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new $,c[T]=new $;let d=new $,m=new $,l=new $,f=new Qt,g=new Qt,v=new Qt,x=new $,_=new $;function w(T,M,E){h[T]=h[M]=h[E]=1,d.fromBufferAttribute(n,T),m.fromBufferAttribute(n,M),l.fromBufferAttribute(n,E),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),v.fromBufferAttribute(r,E),m.sub(d),l.sub(d),g.sub(f),v.sub(f);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(x.copy(m).multiplyScalar(v.y).addScaledVector(l,-g.y).multiplyScalar(I),_.copy(l).multiplyScalar(g.x).addScaledVector(m,-v.x).multiplyScalar(I),o[T].add(x),o[M].add(x),o[E].add(x),c[T].add(_),c[M].add(_),c[E].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,M=S.length;T<M;++T){let E=S[T],I=E.start,b=E.count;for(let C=I,N=Math.min(t.count,I+b);C<N;C+=3)w(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let A=new $,R=new $,y=new $,u=new $;function p(T){y.fromBufferAttribute(s,T),u.copy(y);let M=o[T];A.copy(M),A.sub(y.multiplyScalar(y.dot(M))).normalize(),A.lengthSq()===0&&(Math.abs(u.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(u,A).normalize()),R.crossVectors(u,M);let I=R.dot(c[T])<0?-1:1;a.setXYZW(T,A.x,A.y,A.z,I)}for(let T=0,M=n.count;T<M;++T)h[T]&&p(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,h=new $,d=new $,m=new $;if(t)for(let l=0,f=t.count;l<f;l+=3){let g=t.getX(l+0),v=t.getX(l+1),x=t.getX(l+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),o.add(d),c.add(d),h.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let l=0,f=e.count;l<f;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(l+0,d.x,d.y,d.z),n.setXYZ(l+1,d.x,d.y,d.z),n.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(o,c){let h=o.array,d=o.itemSize,m=o.normalized,l=new h.constructor(c.length*d),f=0,g=0;for(let v=0,x=c.length;v<x;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let _=0;_<d;_++)l[g++]=h[f++]}return new Oe(l,d,m)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let d=0,m=h.length;d<m;d++){let l=h[d],f=t(l,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let m=0,l=h.length;m<l;m++){let f=h[m];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],m=r[h];for(let l=0,f=m.length;l<f;l++)d.push(m[l].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new $,Ef=new $,Rf=new Wt,An=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(Ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cf=0,gi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Ss,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new $,Rl=new $,Vr=new $,Gr=new $,Js=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),c=-Gr.dot(Vr),h=Gr.lengthSq(),d=Math.abs(1-a*a),m,l,f,g;if(d>0)if(m=a*c-o,l=a*o-c,g=r*d,m>=0)if(l>=-g)if(l<=g){let v=1/d;m*=v,l*=v,f=m*(m+a*l+2*o)+l*(a*m+l+2*c)+h}else l=r,m=Math.max(0,-(a*l+o)),f=-m*m+l*(l+2*c)+h;else l=-r,m=Math.max(0,-(a*l+o)),f=-m*m+l*(l+2*c)+h;else l<=-g?(m=Math.max(0,-(-a*r+o)),l=m>0?-r:Math.min(Math.max(-r,-c),r),f=-m*m+l*(l+2*c)+h):l<=g?(m=0,l=Math.min(Math.max(-r,-c),r),f=l*(l+2*c)+h):(m=Math.max(0,-(a*r+o)),l=m>0?r:Math.min(Math.max(-r,-c),r),f=-m*m+l*(l+2*c)+h);else l=a>0?-r:r,m=Math.max(0,-(a*l+o)),f=-m*m+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Rl).addScaledVector(Vr,l),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),d>=0?(r=(t.min.y-l.y)*d,a=(t.max.y-l.y)*d):(r=(t.max.y-l.y)*d,a=(t.min.y-l.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-l.z)*m,c=(t.max.z-l.z)*m):(o=(t.max.z-l.z)*m,c=(t.min.z-l.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,d=o.z,m=t.x-a.x,l=t.y-a.y,f=t.z-a.z,g=e.x-a.x,v=e.y-a.y,x=e.z-a.z,_=n.x-a.x,w=n.y-a.y,S=n.z-a.z,A=Math.abs(c),R=Math.abs(h),y=Math.abs(d),u,p,T,M,E,I,b,C,N,O,D,B;if(A>=R&&A>=y?(T=c,I=m,N=g,B=_,c>=0?(u=h,p=d,M=l,E=f,b=v,C=x,O=w,D=S):(u=d,p=h,M=f,E=l,b=x,C=v,O=S,D=w)):R>=y?(T=h,I=l,N=v,B=w,h>=0?(u=d,p=c,M=f,E=m,b=x,C=g,O=S,D=_):(u=c,p=d,M=m,E=f,b=g,C=x,O=_,D=S)):(T=d,I=f,N=x,B=S,d>=0?(u=c,p=h,M=m,E=l,b=g,C=v,O=_,D=w):(u=h,p=c,M=l,E=m,b=v,C=g,O=w,D=_)),T===0)return null;let k=u/T,G=p/T,nt=1/T,W=M-k*I,U=E-G*I,H=b-k*N,z=C-G*N,K=O-k*B,Z=D-G*B,Y=K*z-Z*H,J=W*Z-U*K,lt=H*U-z*W;if(s){if(Y<0||J<0||lt<0)return null}else if((Y<0||J<0||lt<0)&&(Y>0||J>0||lt>0))return null;let ot=Y+J+lt;if(ot===0)return null;let ut=nt*(Y*I+J*N+lt*B);return(ot>0?ut<0:ut>0)?null:this.at(ut/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ma=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eh=new de,Oi=new Js,Hr=new zi,Rh=new $,Wr=new $,Xr=new $,qr=new $,Ch=new $,Ih=new $,Ph=new $,Yr=new Qt,Zr=new Qt,$r=new Qt,Cl=new se,Kr=new se,Lh=new $,Jr=new $,Ie=class extends sn{constructor(t=new We,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Kr.setScalar(0);for(let h=0,d=a.length;h<d;h++){let m=c[h];m!==0&&(Cl.fromBufferAttribute(a[h],e),o?Kr.addScaledVector(Cl,m):Kr.addScaledVector(Cl.sub(n),m))}n.add(Kr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Hr,Rh)===null||Oi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,l=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=l.length;g<v;g++){let x=l[g],_=a[x.materialIndex],w=Math.max(x.start,f.start),S=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let A=w,R=S;A<R;A+=3){let y=o.getX(A),u=o.getX(A+1),p=o.getX(A+2);s=jr(this,_,t,n,h,d,m,y,u,p),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let x=g,_=v;x<_;x+=3){let w=o.getX(x),S=o.getX(x+1),A=o.getX(x+2);s=jr(this,a,t,n,h,d,m,w,S,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=l.length;g<v;g++){let x=l[g],_=a[x.materialIndex],w=Math.max(x.start,f.start),S=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let A=w,R=S;A<R;A+=3){let y=A,u=A+1,p=A+2;s=jr(this,_,t,n,h,d,m,y,u,p),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let x=g,_=v;x<_;x+=3){let w=x,S=x+1,A=x+2;s=jr(this,a,t,n,h,d,m,w,S,A),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function If(i,t,e,n,s,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===vi,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Jr);return h<e.near||h>e.far?null:{distance:h,point:Jr.clone(),object:i}}function jr(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",c,Xr),i.getVertexAttribute("position",h,qr);let d=If(i,t,e,n,Wr,Xr,qr,Lh);if(d){let m=new $;Zs.getBarycoord(Lh,Wr,Xr,qr,m),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",c,Zr),i.getVertexAttribute("uv",h,$r),d.uv=new Qt().addScaledVector(Yr,m.x).addScaledVector(Zr,m.y).addScaledVector($r,m.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",c,Zr),i.getVertexAttribute("uv1",h,$r),d.uv1=new Qt().addScaledVector(Yr,m.x).addScaledVector(Zr,m.y).addScaledVector($r,m.z)),a&&(i.getVertexAttribute("normal",o,Ch),i.getVertexAttribute("normal",c,Ih),i.getVertexAttribute("normal",h,Ph),d.normal=new $().addScaledVector(Ch,m.x).addScaledVector(Ih,m.y).addScaledVector(Ph,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new $,materialIndex:0};Zs.getNormal(Wr,Xr,qr,l.normal),d.face=l,d.barycoord=m}return d}var Sa=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,c,h=be,d=be,m,l){super(null,a,o,c,h,d,s,r,m,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Bi=new zi,Pf=new Qt(.5,.5),Qr=new $,ki=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],d=r[4],m=r[5],l=r[6],f=r[7],g=r[8],v=r[9],x=r[10],_=r[11],w=r[12],S=r[13],A=r[14],R=r[15];if(s[0].setComponents(h-a,f-d,_-g,R-w).normalize(),s[1].setComponents(h+a,f+d,_+g,R+w).normalize(),s[2].setComponents(h+o,f+m,_+v,R+S).normalize(),s[3].setComponents(h-o,f-m,_-v,R-S).normalize(),n)s[4].setComponents(c,l,x,A).normalize(),s[5].setComponents(h-c,f-l,_-x,R-A).normalize();else if(s[4].setComponents(h-c,f-l,_-x,R-A).normalize(),e===xn)s[5].setComponents(h+c,f+l,_+x,R+A).normalize();else if(e===Hs)s[5].setComponents(c,l,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=Pf.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new de,ba=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wa=new $,Ta=new $,Nh=new de,zs=new Js,ta=new zi,Il=new $,Uh=new $,Aa=class extends sn{constructor(t=new We,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);t.setAttribute("lineDistance",new Se(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Nh.copy(s).invert(),zs.copy(t.ray).applyMatrix4(Nh);let o=r/s.getMaxScaleOnAxis(),c=o*o,h=this.isLineSegments?2:1,d=n.index,l=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,x=g-1;v<x;v+=h){let _=d.getX(v),w=d.getX(v+1),S=ea(this,t,zs,c,_,w,v);S&&e.push(S)}if(this.isLineLoop){let v=d.getX(g-1),x=d.getX(f),_=ea(this,t,zs,c,v,x,g-1);_&&e.push(_)}}else{let f=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let v=f,x=g-1;v<x;v+=h){let _=ea(this,t,zs,c,v,v+1,v);_&&e.push(_)}if(this.isLineLoop){let v=ea(this,t,zs,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ea(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(wa,Ta,Il,Uh)>n)return;Il.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Il);if(!(h<t.near||h>t.far))return{distance:h,point:Uh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new $,Oh=new $,js=class extends Aa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fh.fromBufferAttribute(e,s),Oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(Oh);t.setAttribute("lineDistance",new Se(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qs=class extends $e{constructor(t=[],e=ei,n,s,r,a,o,c,h,d){super(t,e,n,s,r,a,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ti=class extends $e{constructor(t,e,n=En,s,r,a,o=be,c=be,h,d=Bn,m=1){if(d!==Bn&&d!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:t,height:e,depth:m};super(l,s,r,a,o,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tr=class extends ti{constructor(t,e=En,n=ei,s,r,a=be,o=be,c,h=Bn){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_s=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],m=[],l=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(m,2));function g(v,x,_,w,S,A,R,y,u,p,T){let M=A/u,E=R/p,I=A/2,b=R/2,C=y/2,N=u+1,O=p+1,D=0,B=0,k=new $;for(let G=0;G<O;G++){let nt=G*E-b;for(let W=0;W<N;W++){let U=W*M-I;k[v]=U*w,k[x]=nt*S,k[_]=C,h.push(k.x,k.y,k.z),k[v]=0,k[x]=0,k[_]=y>0?1:-1,d.push(k.x,k.y,k.z),m.push(W/u),m.push(1-G/p),D+=1}}for(let G=0;G<p;G++)for(let nt=0;nt<u;nt++){let W=l+nt+N*G,U=l+nt+N*(G+1),H=l+(nt+1)+N*(G+1),z=l+(nt+1)+N*G;c.push(W,U,z),c.push(U,H,z),B+=6}o.addGroup(f,B,T),f+=B,l+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,d=c+1,m=t/o,l=e/c,f=[],g=[],v=[],x=[];for(let _=0;_<d;_++){let w=_*l-a;for(let S=0;S<h;S++){let A=S*m-r;g.push(A,-w,0),v.push(0,0,1),x.push(S/o),x.push(1-_/c)}}for(let _=0;_<c;_++)for(let w=0;w<o;w++){let S=w+h*_,A=w+h*(_+1),R=w+1+h*(_+1),y=w+1+h*_;f.push(S,A,y),f.push(A,R,y)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ir=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,d=[],m=new $,l=new $,f=[],g=[],v=[],x=[];for(let _=0;_<=n;_++){let w=[],S=_/n,A=a+S*o,R=t*Math.cos(A),y=Math.sqrt(t*t-R*R),u=0;_===0&&a===0?u=.5/e:_===n&&c===Math.PI&&(u=-.5/e);for(let p=0;p<=e;p++){let T=p/e,M=s+T*r;m.x=-y*Math.cos(M),m.y=R,m.z=y*Math.sin(M),g.push(m.x,m.y,m.z),l.copy(m).normalize(),v.push(l.x,l.y,l.z),x.push(T+u,1-S),w.push(h++)}d.push(w)}for(let _=0;_<n;_++)for(let w=0;w<e;w++){let S=d[_][w+1],A=d[_][w],R=d[_+1][w],y=d[_+1][w+1];(_!==0||a>0)&&f.push(S,A,y),(_!==n-1||c<Math.PI)&&f.push(A,R,y)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bh(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Su={clone:Wi,merge:Ke},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-n;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,c=2*n-e;break;case Nl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this._offsetPrev,m=this._offsetNext,l=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,x=v*g,_=-l*x+2*l*v-l*g,w=(1+l)*x+(-1.5-2*l)*v+(-.5+l)*g+1,S=(-1-f)*x+(1.5+f)*v+.5*g,A=f*x-f*v;for(let R=0;R!==o;++R)r[R]=_*a[d+R]+w*a[h+R]+S*a[c+R]+A*a[m+R];return r}},Pa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=(n-e)/(s-e),m=1-d;for(let l=0;l!==o;++l)r[l]=a[h+l]*m+a[c+l]*d;return r}},La=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let g=(n-e)/(s-e),v=1-g;for(let x=0;x!==o;++x)r[x]=a[h+x]*v+a[c+x]*g;return r}let l=o*2,f=t-1;for(let g=0;g!==o;++g){let v=a[h+g],x=a[c+g],_=f*l+g*2,w=m[_],S=m[_+1],A=t*l+g*2,R=d[A],y=d[A+1],u=Ff(n,e,w,R,s);r[g]=bu(u,v,S,y,x)}return r}};function bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Uf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ff(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Uf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(e,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:ls(t.settings.inTangents,Array),outTangents:ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&cf(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Gt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(s)c=!0;else{let m=o*n,l=m-n,f=m+n;for(let g=0;g!==n;++g){let v=e[m+g];if(v!==e[l+g]||v!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*n,l=a*n;for(let f=0;f!==n;++f)e[l+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ga;var _i=class extends un{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=ks;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let d=h+o;h!==d;h+=4)nn.slerpFlat(r,0,a,h-o,a,h,c);return r}},sr=class extends un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends un{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ks;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return h.push(d,m),this},this.removeHandler=function(d){let m=h.indexOf(d);return m!==-1&&h.splice(m,2),this},this.getHandler=function(d){for(let m=0,l=h.length;m<l;m+=2){let f=h[m],g=h[m+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new $,sa=new nn,Un=new $,rr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ia,sa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fi=new $,Vh=new Qt,Gh=new Qt,Qe=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Gh),e.subVectors(Gh,Vh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ka=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ys=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cs=-90,hs=1,vs=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(cs,hs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(cs,hs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(cs,hs,t,e);o.layers=this.layers,this.add(o);let c=new Qe(cs,hs,t,e);c.layers=this.layers,this.add(c);let h=new Qe(cs,hs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,d]=this.children,m=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,l,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",Of=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Bf="[^"+mc.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",gc),kf=/(WCOD+)?/.source.replace("WCOD",Bf),Vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Hf=new RegExp("^"+zf+kf+Vf+Gf+"$"),Wf=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Ul=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=Hf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(e.objectIndex)||ra.includes(s)||ra.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Ul;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var Sc=class Sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var Fl=Sc;function xc(i,t,e,n){let s=Xf(n);switch(e){case ic:return i*t;case rc:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case to:return i*t*4/s.components*s.byteLength;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case fr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Eo:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pr:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xf(i){switch(i){case dn:case Ql:return{byteLength:1,components:1};case bs:case tc:case Rn:return{byteLength:2,components:1};case Ka:case Ja:return{byteLength:2,components:4};case En:case $a:case _n:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yf(i){let t=new WeakMap;function e(c,h){let d=c.array,m=c.usage,l=d.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,m),c.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:l}}function n(c,h,d){let m=h.array,l=h.updateRanges;if(i.bindBuffer(d,c),l.length===0)i.bufferSubData(d,0,m);else{l.sort(s);let f=0;for(let g=1;g<l.length;g++){let v=l[f],x=l[g];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,l[f]=x)}l.length=f+1;for(let g=0,v=l.length;g<v;g++){let x=l[g];i.bufferSubData(d,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:o}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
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
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,vm=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Zf,alphahash_pars_fragment:$f,alphamap_fragment:Kf,alphamap_pars_fragment:Jf,alphatest_fragment:jf,alphatest_pars_fragment:Qf,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:dp,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:wp,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Ep,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Ip,fog_pars_vertex:Pp,fog_fragment:Lp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Qp,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:a0,morphcolor_vertex:o0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:d0,normal_pars_fragment:f0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:M0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:I0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:N0,skinning_vertex:U0,skinnormal_vertex:F0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:z0,tonemapping_pars_fragment:k0,transmission_fragment:V0,transmission_pars_fragment:G0,uv_pars_fragment:H0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:Z0,backgroundCube_vert:$0,backgroundCube_frag:K0,cube_vert:J0,cube_frag:j0,depth_vert:Q0,depth_frag:tm,distance_vert:em,distance_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:vm,points_vert:Mm,points_frag:Sm,shadow_vert:bm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Am},_r=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=tn),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Ie(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,t,e){return new _r(i,{minFilter:ni,generateMipmaps:t,type:Rn,colorSpace:Vs,depthBuffer:e})}function Ts(i,t,e){return new Be({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Le,blending:Vi,depthTest:!1,depthWrite:!1})}function Tu(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Au(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Em=256,Eu=256,Rm=512,Tc=class{constructor(t){this._cubeMapGenerator=new Uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lo(6/r),16),Em),o=Math.min(2*a,Eu),c=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=tn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cm());let l=this._blurMaterial.uniforms;return l.envMap.value=m.texture,l.falloff.value=-.5/(d*d),l.level.value=Math.log2(m.width/o),l.sourceSize.value=o,l.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ei||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Lo(s),Eu),Rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cm(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Hn={basic:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ke([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ke([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ke([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Jt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ke([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ke([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ke([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ke([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ke([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Ke([Et.common,Et.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Ke([Et.lights,Et.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hn.physical={uniforms:Ke([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Do={r:0,b:0,g:0},Im=new de,Yu=new Wt;Yu.set(-1,0,0,0,1,0,0,0,1);function Pm(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,c,h,d=null,m=0,l=null,f=new WeakMap,g=null;function v(R){let y=R.isScene===!0?R.background:null;if(y&&y.isTexture){let u=y.mapping;(u===ei||u===Mi||u===or||u===lr)&&R.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(R):y=t.get(y)}return y}function x(R){let y=R.background,u=f.get(R);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(R,u));let p=R.backgroundBlurriness;if(u.texture!==y||u.version!==y.pmremVersion||u.blurriness!==p){let T=y.image;if(!(T&&(y.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new Tc(i)),u.renderTarget=g.fromTexture(y,p,u.renderTarget),u.texture!==y&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),y.addEventListener("dispose",u.onTextureDispose),u.texture=y),u.version=y.pmremVersion,u.blurriness=p}return u.renderTarget.texture}function _(R){let y=!1,u=v(R);u===null?S(a,o):u&&u.isColor&&(S(u,1),y=!0);let p=i.xr.getEnvironmentBlendMode();p==="additive"?e.buffers.color.setClear(0,0,0,1,r):p==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,y){let u=v(y);u&&u.isCubeTexture?(h===void 0&&(h=new Ie(new _s(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Wi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(p,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=u,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(y.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Yu),h.material.toneMapped=te.getTransfer(u.colorSpace)!==ue,(d!==u||m!==u.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,d=u,m=u.version,l=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new Ie(new nr(2,2),new Be({name:"BackgroundMaterial",uniforms:Wi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(u.colorSpace)!==ue,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(d!==u||m!==u.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,d=u,m=u.version,l=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,y){R.getRGB(Do,pc(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,y,r)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,y=1){a.set(R),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:_,addToRenderList:w,dispose:A}}function Lm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(E,I,b,C,N){let O=!1,D=m(E,C,b,I);r!==D&&(r=D,h(r.object)),O=f(E,C,b,N),O&&g(E,C,b,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,A(E,I,b,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function d(E){return i.deleteVertexArray(E)}function m(E,I,b,C){let N=C.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let D=E.isInstancedMesh===!0?E.id:0,B=O[D];B===void 0&&(B={},O[D]=B);let k=B[b.id];k===void 0&&(k={},B[b.id]=k);let G=k[N];return G===void 0&&(G=l(c()),k[N]=G),G}function l(E){let I=[],b=[],C=[];for(let N=0;N<e;N++)I[N]=0,b[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:b,attributeDivisors:C,object:E,attributes:{},index:null}}function f(E,I,b,C){let N=r.attributes,O=I.attributes,D=0,B=b.getAttributes();for(let k in B)if(B[k].location>=0){let nt=N[k],W=O[k];if(W===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),nt===void 0||nt.attribute!==W||W&&nt.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==C}function g(E,I,b,C){let N={},O=I.attributes,D=0,B=b.getAttributes();for(let k in B)if(B[k].location>=0){let nt=O[k];nt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor));let W={};W.attribute=nt,nt&&nt.data&&(W.data=nt.data),N[k]=W,D++}r.attributes=N,r.attributesNum=D,r.index=C}function v(){let E=r.newAttributes;for(let I=0,b=E.length;I<b;I++)E[I]=0}function x(E){_(E,0)}function _(E,I){let b=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;b[E]=1,C[E]===0&&(i.enableVertexAttribArray(E),C[E]=1),N[E]!==I&&(i.vertexAttribDivisor(E,I),N[E]=I)}function w(){let E=r.newAttributes,I=r.enabledAttributes;for(let b=0,C=I.length;b<C;b++)I[b]!==E[b]&&(i.disableVertexAttribArray(b),I[b]=0)}function S(E,I,b,C,N,O,D){D===!0?i.vertexAttribIPointer(E,I,b,N,O):i.vertexAttribPointer(E,I,b,C,N,O)}function A(E,I,b,C){v();let N=C.attributes,O=b.getAttributes(),D=I.defaultAttributeValues;for(let B in O){let k=O[B];if(k.location>=0){let G=N[B];if(G===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),G!==void 0){let nt=G.normalized,W=G.itemSize,U=t.get(G);if(U===void 0)continue;let H=U.buffer,z=U.type,K=U.bytesPerElement,Z=z===i.INT||z===i.UNSIGNED_INT||G.gpuType===$a;if(G.isInterleavedBufferAttribute){let Y=G.data,J=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,lt=G.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)_(k.location+ot,Y.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ot=0;ot<k.locationSize;ot++)x(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ot=0;ot<k.locationSize;ot++)S(k.location+ot,W/k.locationSize,z,nt,J*K,(lt+W/k.locationSize*ot)*K,Z)}else{if(G.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)_(k.location+Y,G.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Y=0;Y<k.locationSize;Y++)x(k.location+Y);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Y=0;Y<k.locationSize;Y++)S(k.location+Y,W/k.locationSize,z,nt,W*K,W/k.locationSize*Y*K,Z)}}else if(D!==void 0){let nt=D[B];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}w()}function R(){T();for(let E in n){let I=n[E];for(let b in I){let C=I[b];for(let N in C){let O=C[N];for(let D in O)d(O[D].object),delete O[D];delete C[N]}}delete n[E]}}function y(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let b in I){let C=I[b];for(let N in C){let O=C[N];for(let D in O)d(O[D].object),delete O[D];delete C[N]}}delete n[E.id]}function u(E){for(let I in n){let b=n[I];for(let C in b){let N=b[C];if(N[E.id]===void 0)continue;let O=N[E.id];for(let D in O)d(O[D].object),delete O[D];delete N[E.id]}}}function p(E){for(let I in n){let b=n[I],C=E.isInstancedMesh===!0?E.id:0,N=b[C];if(N!==void 0){for(let O in N){let D=N[O];for(let B in D)d(D[B].object),delete D[B];delete N[O]}delete b[C],Object.keys(b).length===0&&delete n[I]}}}function T(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:p,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:x,disableUnusedAttributes:w}}function Dm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let l=0;for(let f=0;f<d;f++)l+=h[f];e.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Cn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let p=u===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==dn&&u!==_n&&!p&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(Vt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:A,maxSamples:R,samples:y}}function Um(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,l){let f=m.length!==0||l||n!==0||s;return s=l,n=m.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,l){e=d(m,l,0)},this.setState=function(m,l,f){let g=m.clippingPlanes,v=m.clipIntersection,x=m.clipShadows,_=i.get(m);if(!s||g===null||g.length===0||r&&!x)r?d(null):h();else{let w=r?0:n,S=w*4,A=_.clippingState||null;c.value=A,A=d(g,l,S,f);for(let R=0;R!==S;++R)A[R]=e[R];_.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,l,f,g){let v=m!==null?m.length:0,x=null;if(v!==0){if(x=c.value,g!==!0||x===null){let _=f+v*4,w=l.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<_)&&(x=new Float32Array(_));for(let S=0,A=f;S!==v;++S,A+=4)a.copy(m[S]).applyMatrix4(w,o),a.normal.toArray(x,A),x[A+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var Ru=256,Fm=3,Om=20,Zu=256,$u=16,Bm=3,zm=new $,km=new Jt,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,l=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(km));let x=new vs(n,s,d);return x.position.copy(o),x.update(c,t),c.autoClear=m,c.autoClearColor=l,c.autoClearDepth=f,c.autoClearStencil=g,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ru,Lo(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===Mi?this._setSize(t.image.length===0?Ru:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),n=Math.log2(t)-Fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Gm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$u);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Vm(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function Gm(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$u}},`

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
	`)}function Hm(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Om}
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
	`)}function Wm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(l,f=!1){return l==null?null:f?a(l):r(l)}function r(l){if(l&&l.isTexture){let f=l.mapping;if(f===or||f===lr)if(t.has(l)){let g=t.get(l).texture;return o(g,l.mapping)}else{let g=l.image;if(g&&g.height>0){let v=new _r(g.height);return v.fromEquirectangularTexture(i,l),t.set(l,v),l.addEventListener("dispose",h),o(v.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let f=l.mapping,g=f===or||f===lr,v=f===ei||f===Mi;if(g||v){let x=e.get(l),_=x!==void 0?x.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==_)return n===null&&(n=new Oo(i)),x=g?n.fromEquirectangular(l,x):n.fromCubemap(l,x),x.texture.pmremVersion=l.pmremVersion,e.set(l,x),x.texture;if(x!==void 0)return x.texture;{let w=l.image;return g&&w&&w.height>0||v&&w&&c(w)?(n===null&&(n=new Oo(i)),x=g?n.fromEquirectangular(l):n.fromCubemap(l),x.texture.pmremVersion=l.pmremVersion,e.set(l,x),l.addEventListener("dispose",d),x.texture):null}}}return l}function o(l,f){return f===or?l.mapping=ei:f===lr&&(l.mapping=Mi),l}function c(l){let f=0,g=6;for(let v=0;v<g;v++)l[v]!==void 0&&f++;return f===g}function h(l){let f=l.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(l){let f=l.target;f.removeEventListener("dispose",d);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function qm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(g){let v=g.attributes;for(let x in v)t.update(v[x],i.ARRAY_BUFFER)}function m(g){let v=g.index,x=g.attributes.position,_=0;if(x===void 0)return;let w=v!==null?v.count:x.count-1,S=x.count>=65535?Ks:$s,A=new S(Math.ceil(w/3)*6,1),R=A.array;if(v!==null){let u=v.array;_=v.version;for(let p=0,T=0;p<w;p+=3){let M=u[p+0],E=u[p+1],I=u[p+2];R[T++]=M,R[T++]=E,R[T++]=E,R[T++]=I,R[T++]=I,R[T++]=M}}else{_=x.version;for(let u=0,p=0;u<w;u+=3){let T=u+0,M=u+1,E=u+2;R[p++]=T,R[p++]=M,R[p++]=M,R[p++]=E,R[p++]=E,R[p++]=T}}A.version=_;let y=r.get(g);y&&t.remove(y),r.set(g,A)}function l(g){let v=r.get(g);if(v){let x=g.index;x!==null&&v.version<x.version&&m(g)}else m(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:h,update:d,getWireframeAttribute:l,dispose:f}}function Ym(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,l){i.drawElements(n,l,r,m*a),e.update(l,n,1)}function h(m,l,f){f!==0&&(i.drawElementsInstanced(n,l,r,m*a,f),e.update(l,n,f))}function d(m,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,m,0,f);let v=0;for(let x=0;x<f;x++)v+=l[x];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Zm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $m(i,t,e){let n=new WeakMap,s=new se;function r(a,o,c){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,l=n.get(o);if(l===void 0||l.count!==m){let T=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",T)};l!==void 0&&l.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let A=o.attributes.position.count*S,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*R*4*m),u=new Xs(y,A,R,m);u.type=_n,u.needsUpdate=!0;let p=S*4;for(let M=0;M<m;M++){let E=x[M],I=_[M],b=w[M],C=A*R*4*M;for(let N=0;N<E.count;N++){let O=N*p;f===!0&&(s.fromBufferAttribute(E,N),y[C+O+0]=s.x,y[C+O+1]=s.y,y[C+O+2]=s.z,y[C+O+3]=0),g===!0&&(s.fromBufferAttribute(I,N),y[C+O+4]=s.x,y[C+O+5]=s.y,y[C+O+6]=s.z,y[C+O+7]=0),v===!0&&(s.fromBufferAttribute(b,N),y[C+O+8]=s.x,y[C+O+9]=s.y,y[C+O+10]=s.z,y[C+O+11]=b.itemSize===4?s.w:1)}}l={count:m,texture:u,size:new Qt(A,R)},n.set(o,l),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Km(i,t,e,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,m=h.geometry,l=t.get(h,m);if(r.get(l)!==d&&(t.update(l),r.set(l,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return l}function o(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var Jm={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function jm(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,d=new We;d.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Se([0,2,0,0,2,0],2));let m=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ie(d,m),f=new ka(-1,1,1,-1,0,1),g=null,v=null,x=!1,_,w=null,S=[],A=!1,R=performance.now();this.setSize=function(y,u){a.setSize(y,u),o!==null&&o.setSize(y,u),c!==null&&c.setSize(y,u);for(let p=0;p<S.length;p++){let T=S[p];T.setSize&&T.setSize(y,u)}},this.setEffects=function(y){S=y,A=S.length>0&&S[0].isRenderPass===!0;let u=a.width,p=a.height;S.length>0&&o===null&&(o=new hn(u,p,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new hn(u,p,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(M=>M.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&h===null&&(h=new ti(u,p),r===!0&&(h.format=Vn,h.type=Hi)),a.dispose(),a.depthTexture=T?h:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let M=0;M<S.length;M++){let E=S[M];E.setSize&&E.setSize(u,p),T&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(y,u){if(x||y.toneMapping===kn&&S.length===0)return!1;if(w=u,u!==null){let p=u.width,T=u.height;(a.width!==p||a.height!==T)&&this.setSize(p,T)}return A===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=kn,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=_,x=!0;let u=performance.now(),p=(u-R)/1e3;R=u;let T=a,M=o;for(let E=0;E<S.length;E++){let I=S[E];I.enabled!==!1&&(I.render(y,M,T,p),I.needsSwap!==!1&&(T=M,M=M===o?c:o))}if(g!==y.outputColorSpace||v!==y.toneMapping){g=y.outputColorSpace,v=y.toneMapping,m.defines={},te.getTransfer(g)===ue&&(m.defines.SRGB_TRANSFER="");let E=Jm[v];E&&(m.defines[E]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(w),y.render(l,f),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}var Ku=new $e,Ju=new ti(1,1),ju=new tr(1),Qu=new Xs,td=new va,ed=new Qs,Cu=[],Iu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Ve(e,n)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Ve(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),Ve(e,n)}}function ag(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=cc,i.needsUpdate=!0),i}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(Ju):r=Ku,e.setTexture2D(t||r,s)}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(ju):r=ed,e.setTextureCube(t||r,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qu,s)}function _g(i){switch(i){case 5126:return Qm;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Mg(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Sg(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function bg(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wg(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tg(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ag(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Rg(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Ig(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Dg(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(Ju):a=Ku;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ug(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||td,r[a])}function Fg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(ju):a=ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Og(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function Bg(i){switch(i){case 5126:return yg;case 35664:return vg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function zg(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Nu(e,h===void 0?new Ac(o,i,t):new Ec(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Rc(o),Nu(e,m)),e=m}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);zg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kg=37297,Vg=0;function Gg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fu=new Wt;function Hg(i){te._getMatrix(Fu,te.workingColorSpace,i);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gg(i.getShaderSource(t),o)}else return r}function Wg(i,t){let e=Hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xg={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Zl]:"Custom"};function qg(i,t){let e=Xg[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new $;function Yg(){te.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function $g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(Jg,jg)}function jg(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cc(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(Qg,tx)}function tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ex={[ar]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function nx(i){return ex[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ix={[Mi]:"ENVMAP_MODE_REFRACTION"};function sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rx={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rx[i.combine]||"ENVMAP_BLENDING_NONE"}function ox(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=nx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=sx(e),m=ax(e),l=Zg(e),f=$g(r),g=s.createProgram(),v,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xr).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xr).join(`
`),x.length>0&&(x+=`
`)):(v=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),x=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?jt.tonemapping_pars_fragment:"",e.toneMapping!==kn?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=Cc(a),a=Bu(a,e),a=zu(a,e),o=Cc(o),o=Bu(o,e),o=zu(o,e),a=ku(a),o=ku(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=_+v+a,S=_+x+o,A=Uu(s,s.VERTEX_SHADER,w),R=Uu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,A),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(M){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(A)||"",b=s.getShaderInfoLog(R)||"",C=E.trim(),N=I.trim(),O=b.trim(),D=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,R);else{let k=Ou(s,A,"vertex"),G=Ou(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+C+`
`+k+`
`+G)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(N===""||O==="")&&(B=!1);B&&(M.diagnostics={runnable:D,programLog:C,vertexShader:{log:N,prefix:v},fragmentShader:{log:O,prefix:x}})}s.deleteShader(A),s.deleteShader(R),u=new ws(s,g),p=Kg(s,g)}let u;this.getUniforms=function(){return u===void 0&&y(this),u};let p;this.getAttributes=function(){return p===void 0&&y(this),p};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,kg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=R,this}var lx=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};function cx(i){return i===Si||i===fr||i===pr}function hx(i,t,e,n,s,r){let a=new qs,o=new Ic,c=new Set,h=[],d=new Map,m=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return c.add(u),u===0?"uv":`uv${u}`}function g(u,p,T,M,E,I){let b=M.fog,C=E.geometry,N=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?M.environment:null,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,D=t.get(u.envMap||N,O),B=l[u.type],k=n.precision;u.precision!==null&&(k=n.getMaxPrecision(u.precision),k!==u.precision&&Vt("WebGLProgram.getParameters:",u.precision,"not supported, using",k,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,nt=G!==void 0?G.length:0,W=0;C.morphAttributes.position!==void 0&&(W=1),C.morphAttributes.normal!==void 0&&(W=2),C.morphAttributes.color!==void 0&&(W=3);let U,H,z,K;if(B){let Tt=Hn[B];U=Tt.vertexShader,H=Tt.fragmentShader}else{U=u.vertexShader,H=u.fragmentShader;let Tt=o.getVertexShaderStage(u),It=o.getFragmentShaderStage(u);o.update(u,Tt,It),z=Tt.id,K=It.id}let Z=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),J=E.isInstancedMesh===!0,lt=E.isBatchedMesh===!0,ot=!!u.map,ut=!!u.matcap,mt=!!D,ft=mt&&D.isPMREMTexture===!0,pt=!!u.aoMap,Ut=!!u.lightMap,Ht=!!u.bumpMap&&u.wireframe===!1,Ft=!!u.normalMap,fe=!!u.displacementMap,ne=!!u.emissiveMap,Re=!!u.metalnessMap,ve=!!u.roughnessMap,xe=u.anisotropy>0,q=u.clearcoat>0,oe=u.diffuseRoughness>0,Zt=u.dispersion>0,Kt=u.retroreflectivity>0,_t=u.iridescence>0,pe=u.sheen>0,Ot=u.transmission>0,Bt=xe&&!!u.anisotropyMap,F=q&&!!u.clearcoatMap,P=q&&!!u.clearcoatNormalMap,j=q&&!!u.clearcoatRoughnessMap,dt=oe&&!!u.diffuseRoughnessMap,at=_t&&!!u.iridescenceMap,yt=_t&&!!u.iridescenceThicknessMap,vt=pe&&!!u.sheenColorMap,st=pe&&!!u.sheenRoughnessMap,rt=!!u.specularMap,xt=!!u.specularColorMap,Rt=!!u.specularIntensityMap,V=Ot&&!!u.transmissionMap,it=Ot&&!!u.thicknessMap,ht=!!u.gradientMap,gt=!!u.alphaMap,bt=u.alphaTest>0,wt=!!u.alphaHash,kt=!!u.extensions,ct=kn;u.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Xt=ft?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Dt={shaderID:B,shaderType:u.type,shaderName:u.name,vertexShader:U,fragmentShader:H,defines:u.defines,customVertexShaderID:z,customFragmentShaderID:K,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:k,batching:lt,batchingColor:lt&&E._colorsTexture!==null,instancing:J,instancingColor:J&&E.instanceColor!==null,instancingMorph:J&&E.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:ot,matcap:ut,envMap:mt,envMapMode:mt&&D.mapping,envMapPMREM:ft,envMapMaxLod:ft?Xt.length-1:null,envMapSize:ft?Xt[0].width:null,aoMap:pt,lightMap:Ut,bumpMap:Ht,normalMap:Ft,displacementMap:fe,emissiveMap:ne,normalMapObjectSpace:Ft&&u.normalMapType===cu,normalMapTangentSpace:Ft&&u.normalMapType===ac,packedNormalMap:Ft&&u.normalMapType===ac&&cx(u.normalMap.format),metalnessMap:Re,roughnessMap:ve,anisotropy:xe,anisotropyMap:Bt,clearcoat:q,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:j,diffuseRoughness:oe,diffuseRoughnessMap:dt,dispersion:Zt,retroreflection:Kt,iridescence:_t,iridescenceMap:at,iridescenceThicknessMap:yt,sheen:pe,sheenColorMap:vt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:xt,specularIntensityMap:Rt,transmission:Ot,transmissionMap:V,thicknessMap:it,gradientMap:ht,opaque:u.transparent===!1&&u.blending===Ss&&u.alphaToCoverage===!1,alphaMap:gt,alphaTest:bt,alphaHash:wt,combine:u.combine,mapUv:ot&&f(u.map.channel),aoMapUv:pt&&f(u.aoMap.channel),lightMapUv:Ut&&f(u.lightMap.channel),bumpMapUv:Ht&&f(u.bumpMap.channel),normalMapUv:Ft&&f(u.normalMap.channel),displacementMapUv:fe&&f(u.displacementMap.channel),emissiveMapUv:ne&&f(u.emissiveMap.channel),metalnessMapUv:Re&&f(u.metalnessMap.channel),roughnessMapUv:ve&&f(u.roughnessMap.channel),anisotropyMapUv:Bt&&f(u.anisotropyMap.channel),clearcoatMapUv:F&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(u.sheenRoughnessMap.channel),specularMapUv:rt&&f(u.specularMap.channel),specularColorMapUv:xt&&f(u.specularColorMap.channel),specularIntensityMapUv:Rt&&f(u.specularIntensityMap.channel),transmissionMapUv:V&&f(u.transmissionMap.channel),thicknessMapUv:it&&f(u.thicknessMap.channel),alphaMapUv:gt&&f(u.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ft||xe),vertexNormals:!!C.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(ot||gt),fog:!!b,useFog:u.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||C.attributes.normal===void 0&&Ft===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Y,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:W,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:ot&&u.map.isVideoTexture===!0&&te.getTransfer(u.map.colorSpace)===ue,decodeVideoTextureEmissive:ne&&u.emissiveMap.isVideoTexture===!0&&te.getTransfer(u.emissiveMap.colorSpace)===ue,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===ze,flipSided:u.side===Le,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:kt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&u.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function v(u){let p=[];if(u.shaderID?p.push(u.shaderID):(p.push(u.customVertexShaderID),p.push(u.customFragmentShaderID)),u.defines!==void 0)for(let T in u.defines)p.push(T),p.push(u.defines[T]);return u.isRawShaderMaterial===!1&&(x(p,u),_(p,u)),p.push(u.customProgramCacheKey),p.join()}function x(u,p){u.push(p.precision),u.push(p.outputColorSpace),u.push(p.envMapMode),u.push(p.envMapPMREM),u.push(p.envMapMaxLod),u.push(p.envMapSize),u.push(p.mapUv),u.push(p.alphaMapUv),u.push(p.lightMapUv),u.push(p.aoMapUv),u.push(p.bumpMapUv),u.push(p.normalMapUv),u.push(p.displacementMapUv),u.push(p.emissiveMapUv),u.push(p.metalnessMapUv),u.push(p.roughnessMapUv),u.push(p.anisotropyMapUv),u.push(p.clearcoatMapUv),u.push(p.clearcoatNormalMapUv),u.push(p.clearcoatRoughnessMapUv),u.push(p.diffuseRoughnessMapUv),u.push(p.iridescenceMapUv),u.push(p.iridescenceThicknessMapUv),u.push(p.sheenColorMapUv),u.push(p.sheenRoughnessMapUv),u.push(p.specularMapUv),u.push(p.specularColorMapUv),u.push(p.specularIntensityMapUv),u.push(p.transmissionMapUv),u.push(p.thicknessMapUv),u.push(p.combine),u.push(p.fogExp2),u.push(p.sizeAttenuation),u.push(p.morphTargetsCount),u.push(p.numSunLights),u.push(p.numDirLights),u.push(p.numPointLights),u.push(p.numSpotLights),u.push(p.numSpotLightMaps),u.push(p.numHemiLights),u.push(p.numRectAreaLights),u.push(p.numSunLightShadows),u.push(p.numDirLightShadows),u.push(p.numPointLightShadows),u.push(p.numSpotLightShadows),u.push(p.numSpotLightShadowsWithMaps),u.push(p.numLightProbeGrids),u.push(p.shadowMapType),u.push(p.toneMapping),u.push(p.numClippingPlanes),u.push(p.numClipIntersection),u.push(p.depthPacking)}function _(u,p){a.disableAll(),p.instancing&&a.enable(0),p.instancingColor&&a.enable(1),p.instancingMorph&&a.enable(2),p.matcap&&a.enable(3),p.envMap&&a.enable(4),p.normalMapObjectSpace&&a.enable(5),p.normalMapTangentSpace&&a.enable(6),p.clearcoat&&a.enable(7),p.iridescence&&a.enable(8),p.alphaTest&&a.enable(9),p.vertexColors&&a.enable(10),p.vertexAlphas&&a.enable(11),p.vertexUv1s&&a.enable(12),p.vertexUv2s&&a.enable(13),p.vertexUv3s&&a.enable(14),p.vertexTangents&&a.enable(15),p.anisotropy&&a.enable(16),p.alphaHash&&a.enable(17),p.batching&&a.enable(18),p.dispersion&&a.enable(19),p.retroreflection&&a.enable(24),p.diffuseRoughness&&a.enable(25),p.batchingColor&&a.enable(20),p.gradientMap&&a.enable(21),p.packedNormalMap&&a.enable(22),p.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),p.fog&&a.enable(0),p.useFog&&a.enable(1),p.flatShading&&a.enable(2),p.logarithmicDepthBuffer&&a.enable(3),p.reversedDepthBuffer&&a.enable(4),p.skinning&&a.enable(5),p.morphTargets&&a.enable(6),p.morphNormals&&a.enable(7),p.morphColors&&a.enable(8),p.premultipliedAlpha&&a.enable(9),p.shadowMapEnabled&&a.enable(10),p.doubleSided&&a.enable(11),p.flipSided&&a.enable(12),p.useDepthPacking&&a.enable(13),p.dithering&&a.enable(14),p.transmission&&a.enable(15),p.sheen&&a.enable(16),p.opaque&&a.enable(17),p.pointsUvs&&a.enable(18),p.decodeVideoTexture&&a.enable(19),p.decodeVideoTextureEmissive&&a.enable(20),p.alphaToCoverage&&a.enable(21),p.numLightProbeGrids>0&&a.enable(22),p.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function w(u){let p=l[u.type],T;if(p){let M=Hn[p];T=Su.clone(M.uniforms)}else T=u.uniforms;return T}function S(u,p){let T=d.get(p);return T!==void 0?++T.usedTimes:(T=new ox(i,p,u,s),h.push(T),d.set(p,T)),T}function A(u){if(--u.usedTimes===0){let p=h.indexOf(u);h[p]=h[h.length-1],h.pop(),d.delete(u.cacheKey),u.destroy()}}function R(u){o.remove(u)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:w,acquireProgram:S,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:y}}function ux(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l){let f=0;return l.isInstancedMesh&&(f+=2),l.isSkinnedMesh&&(f+=1),f}function o(l,f,g,v,x,_){let w=i[t];return w===void 0?(w={id:l.id,object:l,geometry:f,material:g,materialVariant:a(l),groupOrder:v,renderOrder:l.renderOrder,z:x,group:_},i[t]=w):(w.id=l.id,w.object=l,w.geometry=f,w.material=g,w.materialVariant=a(l),w.groupOrder=v,w.renderOrder=l.renderOrder,w.z=x,w.group=_),t++,w}function c(l,f,g,v,x,_,w){w.reversedDepth===!0&&(x=-x);let S=o(l,f,g,v,x,_);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function h(l,f,g,v,x,_){let w=o(l,f,g,v,x,_);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):e.unshift(w)}function d(l,f){e.length>1&&e.sort(l||dx),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function m(){for(let l=t,f=i.length;l<f;l++){let g=i[l];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:m,sort:d}}function fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Jt};break;case"SpotLight":e={position:new $,direction:new $,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gx=0;function xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){let t=new px,e=mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new de,a=new de;function o(h){let d=0,m=0,l=0,f=0,g=0,v=0,x=0,_=0,w=0,S=0,A=0,R=0,y=0,u=0,p=0,T=0;h.sort(xx);for(let E=0,I=h.length;E<I;E++){let b=h[E],C=b.color,N=b.intensity,O=b.distance,D=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Si?D=b.shadow.map.texture:D=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)d+=C.r*N,m+=C.g*N,l+=C.b*N;else if(b.isSunLight){let B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,G=e.get(b);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=G,n.sunShadowMap[g]=D;let nt=k.getViewportCount();for(let W=0;W<nt;W++)n.sunShadowMatrix[v+W]=k.getMatrix(W),n.sunShadowCascade[v+W]=k._cascadeData[W];v+=nt,g++}n.sun[f]=B,f++}else if(b.isDirectionalLight){let B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,G=e.get(b);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=D,n.directionalShadowMatrix[x]=b.shadow.matrix,R++}n.directional[x]=B,x++}else if(b.isSpotLight){let B=t.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(C).multiplyScalar(N),B.distance=O,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,n.spot[w]=B;let k=b.shadow;if(b.map&&(n.spotLightMap[p]=b.map,p++,k.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[w]=k.matrix,b.castShadow){let G=e.get(b);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,n.spotShadow[w]=G,n.spotShadowMap[w]=D,u++}w++}else if(b.isRectAreaLight){let B=t.get(b);B.color.copy(C).multiplyScalar(N),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),n.rectArea[S]=B,S++}else if(b.isPointLight){let B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){let k=b.shadow,G=e.get(b);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=b.shadow.matrix,y++}n.point[_]=B,_++}else if(b.isHemisphereLight){let B=t.get(b);B.skyColor.copy(b.color).multiplyScalar(N),B.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[A]=B,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=l;let M=n.hash;(M.sunLength!==f||M.directionalLength!==x||M.pointLength!==_||M.spotLength!==w||M.rectAreaLength!==S||M.hemiLength!==A||M.numSunShadows!==g||M.numDirectionalShadows!==R||M.numPointShadows!==y||M.numSpotShadows!==u||M.numSpotMaps!==p)&&(n.sun.length=f,n.directional.length=x,n.spot.length=w,n.rectArea.length=S,n.point.length=_,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+p-T,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=T,M.sunLength=f,M.directionalLength=x,M.pointLength=_,M.spotLength=w,M.rectAreaLength=S,M.hemiLength=A,M.numSunShadows=g,M.numDirectionalShadows=R,M.numPointShadows=y,M.numSpotShadows=u,M.numSpotMaps=p,n.version=gx++)}function c(h,d){let m=0,l=0,f=0,g=0,v=0,x=0,_=d.matrixWorldInverse;for(let w=0,S=h.length;w<S;w++){let A=h[w];if(A.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(_),m++}else if(A.isDirectionalLight){let R=n.directional[l];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),l++}else if(A.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),g++}else if(A.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(A.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(A.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),f++}else if(A.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(_),x++}}}return{setup:o,setupView:c,state:n}}function Wu(i){let t=new _x(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function c(){t.setup(e),s.sort((m,l)=>m.priority-l.priority||m.id-l.id)}function h(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function yx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(i),t.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],bx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Xu=new de,gr=new $,wc=new $;function wx(i,t,e){let n=new ki,s=new Qt,r=new Qt,a=new se,o=new Ra,c=new Ca,h={},d=e.maxTextureSize,m={[vi]:Le,[Le]:vi,[ze]:ze},l=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:vx,fragmentShader:Mx}),f=l.clone();f.defines.HORIZONTAL_PASS=1;let g=new We;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(g,l),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let _=this.type;this.render=function(y,u,p){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===Xh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let T=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Vi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let b=_!==this.type;b&&u.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=y.length;C<N;C++){let O=y[C],D=O.shadow;if(D===void 0){Vt("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=k,D.map===null||b===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ms){if(O.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new hn(s.x,s.y,{format:Si,type:Rn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new ti(s.x,s.y,_n),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=Bn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=be,D.map.depthTexture.magFilter=be}else O.isPointLight?(D.map=new _r(s.x),D.map.depthTexture=new tr(s.x,En)):(D.map=new hn(s.x,s.y),D.map.depthTexture=new ti(s.x,s.y,En)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=Bn,this.type===ar?(D.map.depthTexture.compareFunction=k?lc:oc,D.map.depthTexture.minFilter=tn,D.map.depthTexture.magFilter=tn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=be,D.map.depthTexture.magFilter=be);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let G=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,p);let nt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:p.layers;for(let W=0;W<G;W++){let U=D.getCamera(W);if(O.isPointLight){let H=D.camera,z=D.matrix,K=O.distance||H.far;K!==H.far&&(H.far=K,H.updateProjectionMatrix()),gr.setFromMatrixPosition(O.matrixWorld),H.position.copy(gr),wc.copy(H.position),wc.add(Sx[W]),H.up.copy(bx[W]),H.lookAt(wc),H.updateMatrixWorld(),z.makeTranslation(-gr.x,-gr.y,-gr.z),Xu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Xu,H.coordinateSystem,H.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,W),i.clear();else{W===0&&(i.setRenderTarget(D.map),i.clear());let H=D.getViewport(W);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),I.viewport(a)}n=D.getFrustum(W),A(u,p,U,O,nt,this.type)}D.isPointLightShadow!==!0&&this.type===Ms&&w(D,p),D.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(T,M,E)};function w(y,u){let p=t.update(v);l.defines.VSM_SAMPLES!==y.blurSamples&&(l.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new hn(s.x,s.y,{format:Si,type:Rn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),l.uniforms.shadow_pass.value=y.map.depthTexture,l.uniforms.resolution.value.set(y.map.width,y.map.height),l.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(u,null,p,l,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(u,null,p,f,v,null)}function S(y,u,p,T){let M=null,E=p.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(E!==void 0)M=E;else if(M=p.isPointLight===!0?c:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let I=M.uuid,b=u.uuid,C=h[I];C===void 0&&(C={},h[I]=C);let N=C[b];N===void 0&&(N=M.clone(),C[b]=N,u.addEventListener("dispose",R)),M=N}if(M.visible=u.visible,M.wireframe=u.wireframe,T===Ms?M.side=u.shadowSide!==null?u.shadowSide:u.side:M.side=u.shadowSide!==null?u.shadowSide:m[u.side],M.alphaMap=u.alphaMap,M.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,M.map=u.map,M.clipShadows=u.clipShadows,M.clippingPlanes=u.clippingPlanes,M.clipIntersection=u.clipIntersection,M.displacementMap=u.displacementMap,M.displacementScale=u.displacementScale,M.displacementBias=u.displacementBias,M.wireframeLinewidth=u.wireframeLinewidth,M.linewidth=u.linewidth,p.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=p}return M}function A(y,u,p,T,M,E){if(y.visible===!1)return;if(y.layers.test(M)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===Ms)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,y.matrixWorld);let C=t.update(y),N=y.material;if(Array.isArray(N)){let O=C.groups;for(let D=0,B=O.length;D<B;D++){let k=O[D],G=N[k.materialIndex];if(G&&G.visible){let nt=S(y,G,T,E);y.onBeforeShadow(i,y,u,p,C,nt,k),i.renderBufferDirect(p,null,C,nt,y,k),y.onAfterShadow(i,y,u,p,C,nt,k)}}}else if(N.visible){let O=S(y,N,T,E);y.onBeforeShadow(i,y,u,p,C,O,null),i.renderBufferDirect(p,null,C,O,y,null),y.onAfterShadow(i,y,u,p,C,O,null)}}let b=y.children;for(let C=0,N=b.length;C<N;C++)A(b[C],u,p,T,M,E)}function R(y){y.target.removeEventListener("dispose",R);for(let p in h){let T=h[p],M=y.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}function Tx(i,t){function e(){let V=!1,it=new se,ht=null,gt=new se(0,0,0,0);return{setMask:function(bt){ht!==bt&&!V&&(i.colorMask(bt,bt,bt,bt),ht=bt)},setLocked:function(bt){V=bt},setClear:function(bt,wt,kt,ct,Xt){Xt===!0&&(bt*=ct,wt*=ct,kt*=ct),it.set(bt,wt,kt,ct),gt.equals(it)===!1&&(i.clearColor(bt,wt,kt,ct),gt.copy(it))},reset:function(){V=!1,ht=null,gt.set(-1,0,0,0)}}}function n(){let V=!1,it=!1,ht=null,gt=null,bt=null;return{setReversed:function(wt){if(it!==wt){let kt=t.get("EXT_clip_control");wt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),it=wt;let ct=bt;bt=null,this.setClear(ct)}},getReversed:function(){return it},setTest:function(wt){wt?Y(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(wt){ht!==wt&&!V&&(i.depthMask(wt),ht=wt)},setFunc:function(wt){if(it&&(wt=vu[wt]),gt!==wt){switch(wt){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case fs:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=wt}},setLocked:function(wt){V=wt},setClear:function(wt){bt!==wt&&(bt=wt,it&&(wt=1-wt),i.clearDepth(wt))},reset:function(){V=!1,ht=null,gt=null,bt=null,it=!1}}}function s(){let V=!1,it=null,ht=null,gt=null,bt=null,wt=null,kt=null,ct=null,Xt=null;return{setTest:function(Dt){V||(Dt?Y(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Dt){it!==Dt&&!V&&(i.stencilMask(Dt),it=Dt)},setFunc:function(Dt,Tt,It){(ht!==Dt||gt!==Tt||bt!==It)&&(i.stencilFunc(Dt,Tt,It),ht=Dt,gt=Tt,bt=It)},setOp:function(Dt,Tt,It){(wt!==Dt||kt!==Tt||ct!==It)&&(i.stencilOp(Dt,Tt,It),wt=Dt,kt=Tt,ct=It)},setLocked:function(Dt){V=Dt},setClear:function(Dt){Xt!==Dt&&(i.clearStencil(Dt),Xt=Dt)},reset:function(){V=!1,it=null,ht=null,gt=null,bt=null,wt=null,kt=null,ct=null,Xt=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,d={},m={},l={},f=new WeakMap,g=[],v=null,x=!1,_=null,w=null,S=null,A=null,R=null,y=null,u=null,p=new Jt(0,0,0),T=0,M=!1,E=null,I=null,b=null,C=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=B>=2);let G=null,nt={},W=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),H=new se().fromArray(W),z=new se().fromArray(U);function K(V,it,ht,gt){let bt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(V,wt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<ht;kt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(it+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return wt}let Z={};Z[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(ds),Ft(!1),fe(Ol),Y(i.CULL_FACE),Ut(Vi);function Y(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function J(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function lt(V,it){return V===i.FRAMEBUFFER?l[i.DRAW_FRAMEBUFFER]===it&&l[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),l[i.DRAW_FRAMEBUFFER]=it,l[i.READ_FRAMEBUFFER]=it,!0):l[V]===it?!1:(i.bindFramebuffer(V,it),l[V]=it,!0)}function ot(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),l[V]||null}function ut(V,it){let ht=g,gt=!1;if(V){ht=f.get(it),ht===void 0&&(ht=[],f.set(it,ht));let bt=V.textures;if(ht.length!==bt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,kt=bt.length;wt<kt;wt++)ht[wt]=i.COLOR_ATTACHMENT0+wt;ht.length=bt.length,gt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ht)}function mt(V){return v!==V?(i.useProgram(V),v=V,!0):!1}let ft={[Gi]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};ft[Zh]=i.MIN,ft[$h]=i.MAX;let pt={[Wa]:i.ZERO,[Xa]:i.ONE,[Kh]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[qa]:i.DST_ALPHA,[Jh]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[Qh]:i.ONE_MINUS_DST_COLOR,[Ya]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[iu]:i.CONSTANT_ALPHA,[su]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(V,it,ht,gt,bt,wt,kt,ct,Xt,Dt){if(V===Vi){x===!0&&(J(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),V!==Ha){if(V!==_||Dt!==M){if((w!==Gi||R!==Gi)&&(i.blendEquation(i.FUNC_ADD),w=Gi,R=Gi),Dt)switch(V){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",V);break}else switch(V){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",V);break}S=null,A=null,y=null,u=null,p.set(0,0,0),T=0,_=V,M=Dt}return}bt=bt||it,wt=wt||ht,kt=kt||gt,(it!==w||bt!==R)&&(i.blendEquationSeparate(ft[it],ft[bt]),w=it,R=bt),(ht!==S||gt!==A||wt!==y||kt!==u)&&(i.blendFuncSeparate(pt[ht],pt[gt],pt[wt],pt[kt]),S=ht,A=gt,y=wt,u=kt),(ct.equals(p)===!1||Xt!==T)&&(i.blendColor(ct.r,ct.g,ct.b,Xt),p.copy(ct),T=Xt),_=V,M=!1}function Ht(V,it){V.side===ze?J(i.CULL_FACE):Y(i.CULL_FACE);let ht=V.side===Le;it&&(ht=!ht),Ft(ht),V.blending===Ss&&V.transparent===!1?Ut(Vi):Ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let gt=V.stencilWrite;o.setTest(gt),gt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(V){E!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),E=V)}function fe(V){V!==Hh?(Y(i.CULL_FACE),V!==I&&(V===Ol?i.cullFace(i.BACK):V===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),I=V}function ne(V){V!==b&&(D&&i.lineWidth(V),b=V)}function Re(V,it,ht){V?(Y(i.POLYGON_OFFSET_FILL),(C!==it||N!==ht)&&(C=it,N=ht,a.getReversed()&&(it=-it,ht=-ht),i.polygonOffset(it,ht))):J(i.POLYGON_OFFSET_FILL)}function ve(V){V?Y(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function xe(V){V===void 0&&(V=i.TEXTURE0+O-1),G!==V&&(i.activeTexture(V),G=V)}function q(V,it,ht){ht===void 0&&(G===null?ht=i.TEXTURE0+O-1:ht=G);let gt=nt[ht];gt===void 0&&(gt={type:void 0,texture:void 0},nt[ht]=gt),(gt.type!==V||gt.texture!==it)&&(G!==ht&&(i.activeTexture(ht),G=ht),i.bindTexture(V,it||Z[V]),gt.type=V,gt.texture=it)}function oe(){let V=nt[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(V){Gt("WebGLState:",V)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(V){Gt("WebGLState:",V)}}function _t(){try{i.texSubImage2D(...arguments)}catch(V){Gt("WebGLState:",V)}}function pe(){try{i.texSubImage3D(...arguments)}catch(V){Gt("WebGLState:",V)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Gt("WebGLState:",V)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Gt("WebGLState:",V)}}function F(){try{i.texStorage2D(...arguments)}catch(V){Gt("WebGLState:",V)}}function P(){try{i.texStorage3D(...arguments)}catch(V){Gt("WebGLState:",V)}}function j(){try{i.texImage2D(...arguments)}catch(V){Gt("WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){Gt("WebGLState:",V)}}function at(V){return m[V]!==void 0?m[V]:i.getParameter(V)}function yt(V,it){m[V]!==it&&(i.pixelStorei(V,it),m[V]=it)}function vt(V){H.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function st(V){z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),z.copy(V))}function rt(V,it){let ht=h.get(it);ht===void 0&&(ht=new WeakMap,h.set(it,ht));let gt=ht.get(V);gt===void 0&&(gt=i.getUniformBlockIndex(it,V.name),i.uniformBlockBinding(it,gt,gt),ht.set(V,gt))}function xt(V,it,ht){let bt=h.get(it).get(V);c[bt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ht),c[bt]=ht)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},G=null,nt={},l={},c={},f=new WeakMap,g=[],v=null,x=!1,_=null,w=null,S=null,A=null,R=null,y=null,u=null,p=new Jt(0,0,0),T=0,M=!1,E=null,I=null,b=null,C=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:J,bindFramebuffer:lt,getBoundFramebuffer:ot,drawBuffers:ut,useProgram:mt,setBlending:Ut,setMaterial:Ht,setFlipSided:Ft,setCullFace:fe,setLineWidth:ne,setPolygonOffset:Re,setScissorTest:ve,activeTexture:xe,bindTexture:q,unbindTexture:oe,compressedTexImage2D:Zt,compressedTexImage3D:Kt,texImage2D:j,texImage3D:dt,pixelStorei:yt,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:xt,texStorage2D:F,texStorage3D:P,texSubImage2D:_t,texSubImage3D:pe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Bt,scissor:vt,viewport:st,reset:Rt}}function Ax(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qt,d=new WeakMap,m=new Set,l,f=new WeakMap,g=new Set,v=new FinalizationRegistry(F=>g.delete(F)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,P){return x?new OffscreenCanvas(F,P):Ws("canvas")}function w(F,P,j){let dt=1,at=Bt(F);if((at.width>j||at.height>j)&&(dt=j/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let yt=Math.floor(dt*at.width),vt=Math.floor(dt*at.height);l===void 0&&(l=_(yt,vt));let st=P?_(yt,vt):l;return st.width=yt,st.height=vt,st.getContext("2d").drawImage(F,0,0,yt,vt),Vt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+yt+"x"+vt+")."),st}else return"data"in F&&Vt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function S(F){return F.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function A(F){i.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,P,j,dt,at,yt=!1){if(F!==null){if(i[F]!==void 0)return i[F];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let vt;dt&&(vt=t.get("EXT_texture_norm16"),vt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=P;if(P===i.RED&&(j===i.FLOAT&&(st=i.R32F),j===i.HALF_FLOAT&&(st=i.R16F),j===i.UNSIGNED_BYTE&&(st=i.R8),j===i.UNSIGNED_SHORT&&vt&&(st=vt.R16_EXT),j===i.SHORT&&vt&&(st=vt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(st=i.R8UI),j===i.UNSIGNED_SHORT&&(st=i.R16UI),j===i.UNSIGNED_INT&&(st=i.R32UI),j===i.BYTE&&(st=i.R8I),j===i.SHORT&&(st=i.R16I),j===i.INT&&(st=i.R32I)),P===i.RG&&(j===i.FLOAT&&(st=i.RG32F),j===i.HALF_FLOAT&&(st=i.RG16F),j===i.UNSIGNED_BYTE&&(st=i.RG8),j===i.UNSIGNED_SHORT&&vt&&(st=vt.RG16_EXT),j===i.SHORT&&vt&&(st=vt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(st=i.RG8UI),j===i.UNSIGNED_SHORT&&(st=i.RG16UI),j===i.UNSIGNED_INT&&(st=i.RG32UI),j===i.BYTE&&(st=i.RG8I),j===i.SHORT&&(st=i.RG16I),j===i.INT&&(st=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(st=i.RGB8UI),j===i.UNSIGNED_SHORT&&(st=i.RGB16UI),j===i.UNSIGNED_INT&&(st=i.RGB32UI),j===i.BYTE&&(st=i.RGB8I),j===i.SHORT&&(st=i.RGB16I),j===i.INT&&(st=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),j===i.UNSIGNED_INT&&(st=i.RGBA32UI),j===i.BYTE&&(st=i.RGBA8I),j===i.SHORT&&(st=i.RGBA16I),j===i.INT&&(st=i.RGBA32I)),P===i.RGB&&(j===i.UNSIGNED_SHORT&&vt&&(st=vt.RGB16_EXT),j===i.SHORT&&vt&&(st=vt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),P===i.RGBA){let rt=yt?Gs:te.getTransfer(at);j===i.FLOAT&&(st=i.RGBA32F),j===i.HALF_FLOAT&&(st=i.RGBA16F),j===i.UNSIGNED_BYTE&&(st=rt===ue?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&vt&&(st=vt.RGBA16_EXT),j===i.SHORT&&vt&&(st=vt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function u(F,P){let j;return F?P===null||P===En||P===Hi?j=i.DEPTH24_STENCIL8:P===_n?j=i.DEPTH32F_STENCIL8:P===bs&&(j=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===En||P===Hi?j=i.DEPTH_COMPONENT24:P===_n?j=i.DEPTH_COMPONENT32F:P===bs&&(j=i.DEPTH_COMPONENT16),j}function p(F,P){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==be&&F.minFilter!==tn?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function T(F){let P=new WeakRef(F);n.get(F).__ref=P,g.add(P),v.register(F,P,P)}function M(F){let P=n.get(F).__ref;P!==void 0&&(g.delete(P),v.unregister(P))}function E(F){b(F.target)}function I(F){C(F.target)}function b(F){F.removeEventListener("dispose",E),M(F),O(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&m.delete(F)}function C(F){F.removeEventListener("dispose",I),M(F),B(F)}function N(){for(let F of g){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):b(P))}g.clear(),m.clear()}function O(F){let P=n.get(F);if(P.__webglInit===void 0)return;let j=F.source,dt=f.get(j);if(dt){let at=dt[P.__cacheKey];at.usedTimes--,at.usedTimes===0&&D(F),Object.keys(dt).length===0&&f.delete(j)}n.remove(F)}function D(F){let P=n.get(F);i.deleteTexture(P.__webglTexture);let j=F.source,dt=f.get(j);delete dt[P.__cacheKey],a.memory.textures--}function B(F){let P=n.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let j=F.depthTexture;if(j&&j.renderTarget===F&&b(j),F.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let yt=0;yt<P.__webglFramebuffer[at].length;yt++)i.deleteFramebuffer(P.__webglFramebuffer[at][yt]);else i.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)i.deleteFramebuffer(P.__webglFramebuffer[at]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let dt=F.textures;for(let at=0,yt=dt.length;at<yt;at++){let vt=n.get(dt[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(dt[at])}n.remove(F)}let k=0;function G(){k=0}function nt(){return k}function W(F){k=F}function U(){let F=k;return F>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,F}function H(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function z(F,P){let j=n.get(F);if(F.isVideoTexture&&pe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let dt=F.image;if(dt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(j,F,P);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function K(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){Ut(j,F,P);return}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function Z(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){Ut(j,F,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function Y(F,P){let j=n.get(F);if(F.version>0&&j.__version!==F.version){Ht(j,F,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}let J={[pa]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},lt={[be]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[ou]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},ot={[uu]:i.NEVER,[cc]:i.ALWAYS,[du]:i.LESS,[oc]:i.LEQUAL,[fu]:i.EQUAL,[lc]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function ut(F,P){let j=P.magFilter,dt=P.minFilter;if(P.type===_n&&P.format!==Bn&&P.format!==Vn&&t.has("OES_texture_float_linear")===!1&&((j!==be||dt!==be&&dt!==Za)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=be,dt=dt!==be&&dt!==tn&&P.mipmaps.length>0?Za:be),i.texParameteri(F,i.TEXTURE_WRAP_S,J[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,J[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,J[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,lt[j]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,lt[dt]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ot[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===be||P.minFilter!==jl&&P.minFilter!==ni||P.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function mt(F,P){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",E),T(P));let dt=P.source,at=f.get(dt);at===void 0&&(at={},f.set(dt,at));let yt=H(P);if(yt!==F.__cacheKey){at[yt]===void 0&&(at[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),at[yt].usedTimes++;let vt=at[F.__cacheKey];vt!==void 0&&(at[F.__cacheKey].usedTimes--,vt.usedTimes===0&&D(P)),F.__cacheKey=yt,F.__webglTexture=at[yt].texture}return j}function ft(F,P,j){return Math.floor(Math.floor(F/j)/P)}function pt(F,P,j,dt){let yt=F.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,j,dt,P.data);else{yt.sort((Rt,V)=>Rt.start-V.start);let vt=0;for(let Rt=1;Rt<yt.length;Rt++){let V=yt[vt],it=yt[Rt],ht=V.start+V.count,gt=ft(it.start,P.width,4),bt=ft(V.start,P.width,4);it.start<=ht+1&&gt===bt&&ft(it.start+it.count-1,P.width,4)===gt?V.count=Math.max(V.count,it.start+it.count-V.start):(++vt,yt[vt]=it)}yt.length=vt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Rt=0,V=yt.length;Rt<V;Rt++){let it=yt[Rt],ht=Math.floor(it.start/4),gt=Math.ceil(it.count/4),bt=ht%P.width,wt=Math.floor(ht/P.width),kt=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,bt,wt,kt,ct,j,dt,P.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Ut(F,P,j){let dt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(dt=i.TEXTURE_3D);let at=mt(F,P),yt=P.source;e.bindTexture(dt,F.__webglTexture,i.TEXTURE0+j);let vt=n.get(yt);if(yt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ct=te.getPrimaries(te.workingColorSpace),Xt=P.colorSpace===In?null:te.getPrimaries(P.colorSpace),Dt=P.colorSpace===In||ct===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let rt=w(P.image,!1,s.maxTextureSize);rt=Ot(P,rt);let xt=r.convert(P.format,P.colorSpace),Rt=r.convert(P.type),V=y(P.internalFormat,xt,Rt,P.normalized,P.colorSpace,P.isVideoTexture);ut(dt,P);let it,ht=P.mipmaps,gt=P.isVideoTexture!==!0,bt=vt.__version===void 0||at===!0,wt=yt.dataReady,kt=p(P,rt);if(P.isDepthTexture)V=u(P.format===Vn,P.type),bt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,V,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,xt,Rt,null));else if(P.isDataTexture)if(ht.length>0){gt&&bt&&e.texStorage2D(i.TEXTURE_2D,kt,V,ht[0].width,ht[0].height);for(let ct=0,Xt=ht.length;ct<Xt;ct++)it=ht[ct],gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,xt,Rt,it.data):e.texImage2D(i.TEXTURE_2D,ct,V,it.width,it.height,0,xt,Rt,it.data);P.generateMipmaps=!1}else gt?(bt&&e.texStorage2D(i.TEXTURE_2D,kt,V,rt.width,rt.height),wt&&pt(P,rt,xt,Rt)):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,xt,Rt,rt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){gt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,V,ht[0].width,ht[0].height,rt.depth);for(let ct=0,Xt=ht.length;ct<Xt;ct++)if(it=ht[ct],P.format!==Cn)if(xt!==null)if(gt){if(wt)if(P.layerUpdates.size>0){let Dt=xc(it.width,it.height,P.format,P.type);for(let Tt of P.layerUpdates){let It=it.data.subarray(Tt*Dt/it.data.BYTES_PER_ELEMENT,(Tt+1)*Dt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Tt,it.width,it.height,1,xt,It)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,rt.depth,xt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,V,it.width,it.height,rt.depth,0,it.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,rt.depth,xt,Rt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,V,it.width,it.height,rt.depth,0,xt,Rt,it.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{gt&&bt&&e.texStorage2D(i.TEXTURE_2D,kt,V,ht[0].width,ht[0].height);for(let ct=0,Xt=ht.length;ct<Xt;ct++)it=ht[ct],P.format!==Cn?xt!==null?gt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,xt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,V,it.width,it.height,0,it.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,xt,Rt,it.data):e.texImage2D(i.TEXTURE_2D,ct,V,it.width,it.height,0,xt,Rt,it.data)}else if(P.isDataArrayTexture)if(gt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,V,rt.width,rt.height,rt.depth),wt)if(P.layerUpdates.size>0){let ct=xc(rt.width,rt.height,P.format,P.type);for(let Xt of P.layerUpdates){let Dt=rt.data.subarray(Xt*ct/rt.data.BYTES_PER_ELEMENT,(Xt+1)*ct/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,rt.width,rt.height,1,xt,Rt,Dt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,Rt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,rt.width,rt.height,rt.depth,0,xt,Rt,rt.data);else if(P.isData3DTexture)gt?(bt&&e.texStorage3D(i.TEXTURE_3D,kt,V,rt.width,rt.height,rt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,Rt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,V,rt.width,rt.height,rt.depth,0,xt,Rt,rt.data);else if(P.isFramebufferTexture){if(bt)if(gt)e.texStorage2D(i.TEXTURE_2D,kt,V,rt.width,rt.height);else{let ct=rt.width,Xt=rt.height;for(let Dt=0;Dt<kt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,V,ct,Xt,0,xt,Rt,null),ct>>=1,Xt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ct){ct.appendChild(rt),m.add(P),ct.onpaint=It=>{let ie=It.changedElements;for(let en of m)ie.includes(en.image)&&(en.needsUpdate=!0)},ct.requestPaint();return}let Xt;try{Xt=ct.getElementImageDefaultSize(rt)}catch(It){if(It.name!=="InvalidStateError")throw It;ct.requestPaint();return}let Dt=Math.ceil(Xt.width),Tt=Math.ceil(Xt.height);if(Dt===0||Tt===0)return;(bt||F.__width!==Dt||F.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Dt,F.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Dt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(gt&&bt){let ct=Bt(ht[0]);e.texStorage2D(i.TEXTURE_2D,kt,V,ct.width,ct.height)}for(let ct=0,Xt=ht.length;ct<Xt;ct++)it=ht[ct],gt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,Rt,it):e.texImage2D(i.TEXTURE_2D,ct,V,xt,Rt,it);P.generateMipmaps=!1}else if(gt){if(bt){let ct=Bt(rt);e.texStorage2D(i.TEXTURE_2D,kt,V,ct.width,ct.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Rt,rt)}else e.texImage2D(i.TEXTURE_2D,0,V,xt,Rt,rt);S(P)&&P.mipmapsAutoUpdate===!0&&A(dt),vt.__version=yt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Ht(F,P,j){if(P.image.length!==6)return;let dt=mt(F,P),at=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let yt=n.get(at);if(at.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);let vt=te.getPrimaries(te.workingColorSpace),st=P.colorSpace===In?null:te.getPrimaries(P.colorSpace),rt=P.colorSpace===In||vt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let xt=P.isCompressedTexture||P.image[0].isCompressedTexture,Rt=P.image[0]&&P.image[0].isDataTexture,V=[];for(let Tt=0;Tt<6;Tt++)!xt&&!Rt?V[Tt]=w(P.image[Tt],!0,s.maxCubemapSize):V[Tt]=Rt?P.image[Tt].image:P.image[Tt],V[Tt]=Ot(P,V[Tt]);let it=V[0],ht=r.convert(P.format,P.colorSpace),gt=r.convert(P.type),bt=y(P.internalFormat,ht,gt,P.normalized,P.colorSpace),wt=P.isVideoTexture!==!0,kt=yt.__version===void 0||dt===!0,ct=at.dataReady,Xt=p(P,it);ut(i.TEXTURE_CUBE_MAP,P);let Dt;if(P.isDepthTexture){if(bt=u(P.format===Vn,P.type),kt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,it.width,it.height,0,ht,gt,null)}else if(xt){wt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,bt,it.width,it.height);for(let Tt=0;Tt<6;Tt++){Dt=V[Tt].mipmaps;for(let It=0;It<Dt.length;It++){let ie=Dt[It];P.format!==Cn?ht!==null?wt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,ie.width,ie.height,ht,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,bt,ie.width,ie.height,0,ie.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,ie.width,ie.height,ht,gt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,bt,ie.width,ie.height,0,ht,gt,ie.data)}}}else{if(Dt=P.mipmaps,wt&&kt){Dt.length>0&&Xt++;let Tt=Bt(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,V[Tt].width,V[Tt].height,ht,gt,V[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,V[Tt].width,V[Tt].height,0,ht,gt,V[Tt].data);for(let It=0;It<Dt.length;It++){let en=Dt[It].image[Tt].image;wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,en.width,en.height,ht,gt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,bt,en.width,en.height,0,ht,gt,en.data)}}else{wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ht,gt,V[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,ht,gt,V[Tt]);for(let It=0;It<Dt.length;It++){let ie=Dt[It];wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,ht,gt,ie.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,bt,ht,gt,ie.image[Tt])}}}S(P)&&P.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),yt.__version=at.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Ft(F,P,j,dt,at,yt){let vt=r.convert(j.format,j.colorSpace),st=r.convert(j.type),rt=y(j.internalFormat,vt,st,j.normalized,j.colorSpace),xt=n.get(P),Rt=n.get(j);if(Rt.__renderTarget=P,!xt.__hasExternalTextures){let V=Math.max(1,P.width>>yt),it=Math.max(1,P.height>>yt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,yt,rt,V,it,P.depth,0,vt,st,null):e.texImage2D(at,yt,rt,V,it,0,vt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,Rt.__webglTexture,0,Kt(P)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,Rt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(F,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){let dt=P.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,yt=u(P.stencilBuffer,at),vt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(P),yt,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(P),yt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,yt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,F)}else{let dt=P.textures;for(let at=0;at<dt.length;at++){let yt=dt[at],vt=r.convert(yt.format,yt.colorSpace),st=r.convert(yt.type),rt=y(yt.internalFormat,vt,st,yt.normalized,yt.colorSpace);_t(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(P),rt,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(P),rt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,rt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(F,P,j){let dt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(P.depthTexture);at.__renderTarget=P;let yt=dt?P.depthTexture.image[0]:P.depthTexture.image;(!at.__webglTexture||yt.width!==P.width||yt.height!==P.height)&&(yt.width=P.width,yt.height=P.height,P.depthTexture.needsUpdate=!0),dt?Y(P.depthTexture,0):z(P.depthTexture,0);let vt=at.__webglTexture,st=Kt(P),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,xt=P.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Bn)_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,xt,rt,vt,0);else if(P.depthTexture.format===Vn)_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,rt,vt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,xt,rt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(F){let P=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let dt=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),dt){let at=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),P.__depthDisposeCallback=at}P.__boundDepthTexture=dt}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(j)for(let dt=0;dt<6;dt++)ne(P.__webglFramebuffer[dt],F,dt);else F.texture.mipmaps.length>0?ne(P.__webglFramebuffer[0],F,0):ne(P.__webglFramebuffer,F,0);else if(j){P.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[dt]),P.__webglDepthbuffer[dt]===void 0)P.__webglDepthbuffer[dt]=i.createRenderbuffer(),fe(P.__webglDepthbuffer[dt],F,!1);else{let at=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),fe(P.__webglDepthbuffer,F,!1);else{let at=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(F,P,j){let dt=n.get(F);P!==void 0&&Ft(dt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Re(F)}function xe(F){let P=F.texture,j=n.get(F),dt=n.get(P);F.addEventListener("dispose",I),T(F);let at=F.textures,yt=F.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=P.version,a.memory.textures++),yt){j.__webglFramebuffer=[];for(let st=0;st<6;st++)if(P.mipmaps.length>0){j.__webglFramebuffer[st]=[];for(let rt=0;rt<P.mipmaps.length;rt++)j.__webglFramebuffer[st][rt]=i.createFramebuffer()}else j.__webglFramebuffer[st]=i.createFramebuffer()}else{if(P.mipmaps.length>0){j.__webglFramebuffer=[];for(let st=0;st<P.mipmaps.length;st++)j.__webglFramebuffer[st]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(vt)for(let st=0,rt=at.length;st<rt;st++){let xt=n.get(at[st]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&_t(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];j.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[st]);let xt=r.convert(rt.format,rt.colorSpace),Rt=r.convert(rt.type),V=y(rt.internalFormat,xt,Rt,rt.normalized,rt.colorSpace,F.isXRRenderTarget===!0),it=Kt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,V,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,j.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ut(i.TEXTURE_CUBE_MAP,P);for(let st=0;st<6;st++)if(P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Ft(j.__webglFramebuffer[st][rt],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Ft(j.__webglFramebuffer[st],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);S(P)?A(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let st=0,rt=at.length;st<rt;st++){let xt=at[st],Rt=n.get(xt),V=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Rt.__webglTexture),ut(V,xt),Ft(j.__webglFramebuffer,F,xt,i.COLOR_ATTACHMENT0+st,V,0),S(xt)&&A(V)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(st=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),ut(st,P),P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Ft(j.__webglFramebuffer[rt],F,P,i.COLOR_ATTACHMENT0,st,rt);else Ft(j.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,st,0);S(P)?A(st):P.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Re(F)}function q(F){let P=F.textures;for(let j=0,dt=P.length;j<dt;j++){let at=P[j];if(S(at)&&at.mipmapsAutoUpdate===!0){let yt=R(F),vt=n.get(at).__webglTexture;e.bindTexture(yt,vt),A(yt),e.unbindTexture()}}}let oe=[];function Zt(F){if(F.samples>0){if(_t(F)===!1){let P=F.textures,j=F.width,dt=F.height,at=i.COLOR_BUFFER_BIT,yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(F),st=P.length>1;if(st)for(let xt=0;xt<P.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<P.length;xt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Rt=n.get(P[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,j,dt,0,0,j,dt,at,i.NEAREST),c===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+xt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&oe.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let xt=0;xt<P.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Rt=n.get(P[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Kt(F){return Math.min(s.maxSamples,F.samples)}function _t(F){let P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function pe(F){let P=a.render.frame;d.get(F)!==P&&(d.set(F,P),F.update())}function Ot(F,P){let j=F.colorSpace,dt=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==Vs&&j!==In&&(te.getTransfer(j)===ue?(dt!==Cn||at!==dn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",j)),P}function Bt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=G,this.getTextureUnits=nt,this.setTextureUnits=W,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=ve,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=_t,this.dispose=N}function Ex(i,t){function e(n,s=In){let r,a=te.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===tc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===fr||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===So||n===bo||n===wo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Eo||n===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Io||n===pr||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,d=null,m=null,l=null,f=null,g=null,v=typeof XRWebGLBinding<"u",x=new Lc,_={},w=e.getContextAttributes(),S=null,A=null,R=[],y=[],u=new Qt,p=null,T=null,M=new Qe;M.viewport=new se;let E=new Qe;E.viewport=new se;let I=[M,E],b=new Va,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let z=R[H];return z===void 0&&(z=new gs,R[H]=z),z.getTargetRaySpace()},this.getControllerGrip=function(H){let z=R[H];return z===void 0&&(z=new gs,R[H]=z),z.getGripSpace()},this.getHand=function(H){let z=R[H];return z===void 0&&(z=new gs,R[H]=z),z.getHandSpace()};function O(H){let z=y.indexOf(H.inputSource);if(z===-1)return;let K=R[z];K!==void 0&&(K.update(H.inputSource,H.frame,h||a),K.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let H=0;H<R.length;H++){let z=y[H];z!==null&&(y[H]=null,R[H].disconnect(z))}C=null,N=null,x.reset();for(let H in _)delete _[H];if(t.setRenderTarget(S),f=null,l=null,m=null,s=null,A=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(u.width,u.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Z=null,Y=null;w.depth&&(Y=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=w.stencil?Vn:Bn,Z=w.stencil?Hi:En);let J={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};m=this.getBinding(),l=m.createProjectionLayer(J),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),A=new hn(l.textureWidth,l.textureHeight,{format:Cn,type:dn,depthTexture:new ti(l.textureWidth,l.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new hn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(H){for(let z=0;z<H.removed.length;z++){let K=H.removed[z],Z=y.indexOf(K);Z>=0&&(y[Z]=null,R[Z].disconnect(K))}for(let z=0;z<H.added.length;z++){let K=H.added[z],Z=y.indexOf(K);if(Z===-1){for(let J=0;J<R.length;J++)if(J>=y.length){y.push(K),Z=J;break}else if(y[J]===null){y[J]=K,Z=J;break}if(Z===-1)break}let Y=R[Z];Y&&Y.connect(K)}}function k(H,z){z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let z=H.near,K=H.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(K=x.depthFar)),b.near=E.near=M.near=z,b.far=E.far=M.far=K,(C!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,N=b.far),b.layers.mask=H.layers.mask|6,M.layers.mask=b.layers.mask&-5,E.layers.mask=b.layers.mask&-3;let Z=H.parent,Y=b.cameras;k(b,Z);for(let J=0;J<Y.length;J++)k(Y[J],Z);b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),G(H,b,Z)};function G(H,z,K){K===null?H.matrix.copy(z.matrixWorld):(H.matrix.copy(K.matrixWorld),H.matrix.invert(),H.matrix.multiply(z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(z.projectionMatrix),H.projectionMatrixInverse.copy(z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&f===null))return c},this.setFoveation=function(H){c=H,l!==null&&(l.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)},this.getCameraTexture=function(H){return _[H]};let nt=null;function W(H,z){if(d=z.getViewerPose(h||a),g=z,d!==null){let K=d.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Z=!1;K.length!==b.cameras.length&&(b.cameras.length=0,Z=!0);for(let ot=0;ot<K.length;ot++){let ut=K[ot],mt=null;if(f!==null)mt=f.getViewport(ut);else{let pt=m.getViewSubImage(l,ut);mt=pt.viewport,ot===0&&(t.setRenderTargetTextures(A,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(A))}let ft=I[ot];ft===void 0&&(ft=new Qe,ft.layers.enable(ot),ft.viewport=new se,I[ot]=ft),ft.matrix.fromArray(ut.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ut.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),ot===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Z===!0&&b.cameras.push(ft)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let ot=m.getDepthInformation(K[0]);ot&&ot.isValid&&ot.texture&&x.init(ot,s.renderState)}if(Y&&Y.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let ot=0;ot<K.length;ot++){let ut=K[ot].camera;if(ut){let mt=_[ut];mt||(mt=new er,_[ut]=mt);let ft=m.getCameraImage(ut);mt.sourceTexture=ft}}}}for(let K=0;K<R.length;K++){let Z=y[K],Y=R[K];Z!==null&&Y!==void 0&&Y.update(Z,z,h||a)}nt&&nt(H,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let U=new qu;U.setAnimationLoop(W),this.setAnimationLoop=function(H){nt=H},this.dispose=function(){}}},Ix=new de,nd=new Wt;nd.set(-1,0,0,0,1,0,0,0,1);function Px(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,pc(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,w,S,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),m(x,_)):_.isMeshPhongMaterial?(r(x,_),d(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),l(x,_),_.isMeshPhysicalMaterial&&f(x,_,A)):_.isMeshMatcapMaterial?(r(x,_),g(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),v(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&o(x,_)):_.isPointsMaterial?c(x,_,w,S):_.isSpriteMaterial?h(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Le&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Le&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let w=t.get(_),S=w.envMap,A=w.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(nd),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function o(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function c(x,_,w,S){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*w,x.scale.value=S*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function d(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function m(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function l(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function f(x,_,w){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Le&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,_){_.matcap&&(x.matcap.value=_.matcap)}function v(x,_){let w=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,t,e,n){let s={},r={};function a(w,S){let A=S.program;n.uniformBlockBinding(w,A,s[w.id])}function o(w,S){let A=s[w.id];A===void 0&&(g(w),A=c(w),s[w.id]=A,w.addEventListener("dispose",x));let R=S.program;n.updateUBOMapping(w,R);let y=t.render.frame;r[w.id]!==y&&(h(w),r[w.id]=y)}function c(w){let S=i.createBuffer(),A=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(w){let S=s[w.id],A=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,u=A.length;y<u;y++){let p=A[y];if(Array.isArray(p))for(let T=0,M=p.length;T<M;T++)d(p[T],y,T,R);else d(p,y,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,S,A,R){if(l(w,S,A,R)===!0){let y=w.__offset,u=w.value;if(Array.isArray(u)){let p=0;for(let T=0;T<u.length;T++){let M=u[T],E=v(M,!0);m(M,w.__data,p),p+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,w.__data)}}function m(w,S,A){typeof w=="number"||typeof w=="boolean"?S[A]=w:w.isMatrix3?(S[A]=w.elements[0],S[A+1]=w.elements[1],S[A+2]=w.elements[2],S[A+3]=0,S[A+4]=w.elements[3],S[A+5]=w.elements[4],S[A+6]=w.elements[5],S[A+7]=0,S[A+8]=w.elements[6],S[A+9]=w.elements[7],S[A+10]=w.elements[8],S[A+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-A),A):w.toArray(S,A)}function l(w,S,A,R){let y=w.value,u=S+"_"+A;if(Array.isArray(y)){R[u]===void 0&&(R[u]=[]);let p=R[u],T=!1;for(let M=0;M<y.length;M++)f(y[M],p,M)===!0&&(T=!0);return T}return f(y,R,u)}function f(w,S,A){if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:ArrayBuffer.isView(w)?S[A]=w.slice():S[A]=w.clone(),!0;{let R=S[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function g(w){let S=w.uniforms,A=0,R=16;for(let u=0,p=S.length;u<p;u++){let T=Array.isArray(S[u])?S[u]:[S[u]];for(let M=0,E=T.length;M<E;M++){let I=T[M],b=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(S[u])||Array.isArray(I.value),N=A;for(let D=0,B=b.length;D<B;D++){let k=b[D],G=v(k,C),nt=A%R,W=nt%G.boundary,U=nt+W;A+=W,U!==0&&R-U<G.storage&&(A+=R-U),D===0&&(N=A),A+=G.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((A-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let y=A%R;return y>0&&(A+=R-y),w.__size=A,w.__cache={},this}function v(w,S){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function x(w){let S=w.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Nx(){return Gn===null&&(Gn=new Sa(Dx,16,16,Si,Rn),Gn.name="DFG_LUT",Gn.minFilter=tn,Gn.magFilter=tn,Gn.wrapS=Fn,Gn.wrapT=Fn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Bo=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:l=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,x=new Set([to,Qa,ja]),_=new Set([dn,En,bs,Hi,Ka,Ja]),w=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,y=null,u=[],p=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1,I=null,b=null,C=null,N=null;this._outputColorSpace=je;let O=0,D=0,B=null,k=-1,G=null,nt=new se,W=new se,U=null,H=new Jt(0),z=0,K=e.width,Z=e.height,Y=1,J=null,lt=null,ot=new se(0,0,K,Z),ut=new se(0,0,K,Z),mt=!1,ft=new ki,pt=new ba,Ut=!1,Ht=!1,Ft=new de,fe=new $,ne=new se,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function xe(){return B===null?Y:1}let q=n;function oe(L,X){return e.getContext(L,X)}let Zt,Kt,_t,pe,Ot,Bt,F,P,j,dt,at,yt,vt,st,rt,xt,Rt,V,it,ht,gt,bt,wt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),q===null){let X="webgl2";if(q=oe(X,L),q===null)throw oe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(L){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Gt("WebGLRenderer: "+L.message),L}function kt(){Zt=new Xm(q),Zt.init(),gt=new Ex(q,Zt),Kt=new Nm(q,Zt,t,gt),_t=new Tx(q,Zt),Kt.reversedDepthBuffer&&l&&_t.buffers.depth.setReversed(!0),b=q.createFramebuffer(),C=q.createFramebuffer(),N=q.createFramebuffer(),pe=new Zm(q),Ot=new ux,Bt=new Ax(q,Zt,_t,Ot,Kt,gt,pe),F=new Wm(M),P=new Yf(q),bt=new Lm(q,P),j=new qm(q,P,pe,bt),dt=new Km(q,j,P,bt,pe),V=new $m(q,Kt,Bt),rt=new Um(Ot),at=new hx(M,F,Zt,Kt,bt,rt),yt=new Px(M,Ot),vt=new fx,st=new yx(Zt),Rt=new Pm(M,F,_t,dt,g,c),xt=new wx(M,dt,Kt),wt=new Lx(q,pe,Kt,_t),it=new Dm(q,Zt,pe),ht=new Ym(q,Zt,pe),pe.programs=at.programs,M.capabilities=Kt,M.extensions=Zt,M.properties=Ot,M.renderLists=vt,M.shadowMap=xt,M.state=_t,M.info=pe}v!==dn&&(T=new jm(v,e.width,e.height,o,s,r));let ct=new Dc(M,q);this.xr=ct,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Zt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Zt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(L){L===void 0||L===Y||(Y=L,this.setSize(K,Z,!1))},this.getSize=function(L){return L.set(K,Z)},this.setSize=function(L,X,et=!0){if(ct.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,Z=X,e.width=Math.floor(L*Y),e.height=Math.floor(X*Y),et===!0&&(e.style.width=L+"px",e.style.height=X+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(K*Y,Z*Y).floor()},this.setDrawingBufferSize=function(L,X,et){K=L,Z=X,Y=et,e.width=Math.floor(L*et),e.height=Math.floor(X*et),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(v===dn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(nt)},this.getViewport=function(L){return L.copy(ot)},this.setViewport=function(L,X,et,Q){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,X,et,Q),_t.viewport(nt.copy(ot).multiplyScalar(xe()).round())},this.getScissor=function(L){return L.copy(ut)},this.setScissor=function(L,X,et,Q){L.isVector4?ut.set(L.x,L.y,L.z,L.w):ut.set(L,X,et,Q),_t.scissor(W.copy(ut).multiplyScalar(xe()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(L){_t.setScissorTest(mt=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,et=!0){let Q=0;if(L){let tt=!1;if(B!==null){let Mt=B.texture.format;tt=x.has(Mt)}if(tt){let Mt=B.texture.type,Ct=_.has(Mt),St=Rt.getClearColor(),At=Rt.getClearAlpha(),Nt=St.r,zt=St.g,qt=St.b;Ct?(w[0]=Nt,w[1]=zt,w[2]=qt,w[3]=At,q.clearBufferuiv(q.COLOR,0,w)):(S[0]=Nt,S[1]=zt,S[2]=qt,S[3]=At,q.clearBufferiv(q.COLOR,0,S))}else Q|=q.COLOR_BUFFER_BIT}X&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),I=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),T!==null&&T.dispose(),Rt.dispose(),vt.dispose(),st.dispose(),Bt.dispose(),Ot.dispose(),F.dispose(),dt.dispose(),j.dispose(),bt.dispose(),wt.dispose(),at.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yi),ct.removeEventListener("sessionend",Zi),Ue.stop()};function Xt(L){L.preventDefault(),dc("WebGLRenderer: Context Lost."),E=!0}function Dt(){dc("WebGLRenderer: Context Restored."),E=!1;let L=pe.autoReset,X=xt.enabled,et=xt.autoUpdate,Q=xt.needsUpdate,tt=xt.type;kt(),pe.autoReset=L,xt.enabled=X,xt.autoUpdate=et,xt.needsUpdate=Q,xt.type=tt}function Tt(L){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function It(L){let X=L.target;X.removeEventListener("dispose",It),ie(X)}function ie(L){en(L),Ot.remove(L)}function en(L){let X=Ot.get(L).programs;X!==void 0&&(X.forEach(function(et){at.releaseProgram(et)}),(L.isShaderMaterial||L.isNodeMaterial)&&at.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,et,Q,tt,Mt){X===null&&(X=Re);let Ct=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=Ns(L,X,et,Q,tt);_t.setMaterial(Q,Ct);let At=et.index,Nt=1;if(Q.wireframe===!0){if(At=j.getWireframeAttribute(et),At===void 0)return;Nt=2}let zt=et.drawRange,qt=et.attributes.position,Pt=zt.start*Nt,$t=(zt.start+zt.count)*Nt;Mt!==null&&(Pt=Math.max(Pt,Mt.start*Nt),$t=Math.min($t,(Mt.start+Mt.count)*Nt)),At!==null?(Pt=Math.max(Pt,0),$t=Math.min($t,At.count)):qt!=null&&(Pt=Math.max(Pt,0),$t=Math.min($t,qt.count));let Me=$t-Pt;if(Me<0||Me===1/0)return;bt.setup(tt,Q,St,et,At);let he,me=it;if(At!==null&&(he=P.get(At),me=ht,me.setIndex(he)),tt.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*xe()),me.setMode(q.LINES)):me.setMode(q.TRIANGLES);else if(tt.isLine){let Xe=Q.linewidth;Xe===void 0&&(Xe=1),_t.setLineWidth(Xe*xe()),tt.isLineSegments?me.setMode(q.LINES):tt.isLineLoop?me.setMode(q.LINE_LOOP):me.setMode(q.LINE_STRIP)}else tt.isPoints?me.setMode(q.POINTS):tt.isSprite&&me.setMode(q.TRIANGLES);if(tt.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))me.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Xe=tt._multiDrawStarts,Lt=tt._multiDrawCounts,Je=tt._multiDrawCount,ce=At?P.get(At).bytesPerElement:1,Li=Ot.get(Q).currentProgram.getUniforms();for(let qe=0;qe<Je;qe++)Li.setValue(q,"_gl_DrawID",qe),me.render(Xe[qe]/ce,Lt[qe])}else if(tt.isInstancedMesh)me.renderInstances(Pt,Me,tt.count);else if(et.isInstancedBufferGeometry){let Xe=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Lt=Math.min(et.instanceCount,Xe);me.renderInstances(Pt,Me,Lt)}else me.render(Pt,Me)};function le(L,X,et,Q){I!==null&&L.isNodeMaterial&&I.setObject(Q,L),Ut===!0&&rt.setState(L,et,!1),L.transparent===!0&&L.side===ze&&L.forceSinglePass===!1?(L.side=Le,L.needsUpdate=!0,Pi(L,X,Q),L.side=vi,L.needsUpdate=!0,Pi(L,X,Q),L.side=ze):Pi(L,X,Q)}this.compile=function(L,X,et=null){et===null&&(et=L),I!==null&&I.renderStart(L,X,et),y=st.get(et),y.init(X),p.push(y),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),L!==et&&L.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),Ht=this.localClippingEnabled,Ut=rt.init(this.clippingPlanes,Ht),Ut===!0&&rt.setGlobalState(this.clippingPlanes,X),I!==null&&xt.render(y.state.shadowsArray,et,X);let Q=new Set;return L.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Mt=tt.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let St=Mt[Ct];le(St,et,X,tt),Q.add(St)}else le(Mt,et,X,tt),Q.add(Mt)}),y=p.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(L,X,et=null){let Q=this.compile(L,X,et);return new Promise(tt=>{function Mt(){if(Q.forEach(function(Ct){let At=Ot.get(Ct).currentProgram;(At===void 0||At.isReady())&&Q.delete(Ct)}),Q.size===0){tt(L);return}setTimeout(Mt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ci=null;function qi(L){Ci&&Ci(L)}function Yi(){Ue.stop()}function Zi(){Ue.start()}let Ue=new qu;Ue.setAnimationLoop(qi),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(L){Ci=L,ct.setAnimationLoop(L),L===null?Ue.stop():Ue.start()},ct.addEventListener("sessionstart",Yi),ct.addEventListener("sessionend",Zi),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(L,X);let et=ct.enabled===!0&&ct.isPresenting===!0,Q=T!==null&&(B===null||et)&&T.begin(M,B);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,X,B),y=st.get(L,p.length),y.init(X),y.state.textureUnits=Bt.getTextureUnits(),p.push(y),Ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?pt.setFromArrayCamera(X):ft.setFromProjectionMatrix(Ft,xn,X.reversedDepth),Ht=this.localClippingEnabled,Ut=rt.init(this.clippingPlanes,Ht),R=vt.get(L,u.length),R.init(),u.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ct=M.xr.getDepthSensingMesh();Ct!==null&&an(Ct,X,-1/0,M.sortObjects)}an(L,X,0,M.sortObjects),R.finish(),I!==null&&I.updateLights(y.state.lightsArray),M.sortObjects===!0&&R.sort(J,lt),ve=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ve&&Rt.addToRenderList(R,L),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&rt.beginShadows();let tt=y.state.shadowsArray;if(xt.render(tt,L,X),Ut===!0&&rt.endShadows(),(Q&&T.hasRenderPass())===!1){let Ct=R.opaque,St=R.transmissive;if(y.setupLights(),X.isArrayCamera){let At=X.cameras;if(St.length>0)for(let Nt=0,zt=At.length;Nt<zt;Nt++){let qt=At[Nt];$i(Ct,St,L,qt)}ve&&Rt.render(L);for(let Nt=0,zt=At.length;Nt<zt;Nt++){let qt=At[Nt];on(R,L,qt,qt.viewport)}}else St.length>0&&$i(Ct,St,L,X),ve&&Rt.render(L),on(R,L,X)}B!==null&&D===0&&(Bt.updateMultisampleRenderTarget(B),Bt.updateRenderTargetMipmap(B)),Q&&T.end(M),L.isScene===!0&&L.onAfterRender(M,L,X),bt.resetDefaultState(),k=-1,G=null,p.pop(),p.length>0?(y=p[p.length-1],Bt.setTextureUnits(y.state.textureUnits),Ut===!0&&rt.setGlobalState(M.clippingPlanes,y.state.camera)):y=null,u.pop(),u.length>0?R=u[u.length-1]:R=null,I!==null&&I.renderEnd()};function an(L,X,et,Q){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){let Ct=X.isArrayCamera?pt:ft;if(!L.frustumCulled||L.intersectsFrustum(Ct)){Q&&ne.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ft);let St=dt.update(L),At=L.material;At.visible&&R.push(L,St,At,et,ne.z,null,X)}}else if(L.isMesh||L.isLine||L.isPoints){let Ct=X.isArrayCamera?pt:ft;if(!L.frustumCulled||L.intersectsFrustum(Ct)){let St=dt.update(L),At=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ne.copy(L.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ne.copy(St.boundingSphere.center)),ne.applyMatrix4(L.matrixWorld).applyMatrix4(Ft)),Array.isArray(At)){let Nt=St.groups;for(let zt=0,qt=Nt.length;zt<qt;zt++){let Pt=Nt[zt],$t=At[Pt.materialIndex];$t&&$t.visible&&R.push(L,St,$t,et,ne.z,Pt,X)}}else At.visible&&R.push(L,St,At,et,ne.z,null,X)}}}let Mt=L.children;for(let Ct=0,St=Mt.length;Ct<St;Ct++)an(Mt[Ct],X,et,Q)}function on(L,X,et,Q){let{opaque:tt,transmissive:Mt,transparent:Ct}=L;y.setupLightsView(et),Ut===!0&&rt.setGlobalState(M.clippingPlanes,et),Q&&_t.viewport(nt.copy(Q)),tt.length>0&&li(tt,X,et),Mt.length>0&&li(Mt,X,et),Ct.length>0&&li(Ct,X,et),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function $i(L,X,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Q.id]===void 0){let Pt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:Pt?Rn:dn,minFilter:ni,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[Q.id],Ct=Q.viewport||nt;Mt.setSize(Ct.z*M.transmissionResolutionScale,Ct.w*M.transmissionResolutionScale);let St=M.getRenderTarget(),At=M.getActiveCubeFace(),Nt=M.getActiveMipmapLevel();M.setRenderTarget(Mt),M.getClearColor(H),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),ve&&Rt.render(et);let zt=M.toneMapping;M.toneMapping=kn;let qt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),y.setupLightsView(Q),Ut===!0&&rt.setGlobalState(M.clippingPlanes,Q),li(L,et,Q),Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let $t=0,Me=X.length;$t<Me;$t++){let he=X[$t],{object:me,geometry:Xe,material:Lt,group:Je}=he;if(Lt.side===ze&&me.layers.test(Q.layers)){let ce=Lt.side;Lt.side=Le,Lt.needsUpdate=!0,mn(me,et,Q,Xe,Lt,Je),Lt.side=ce,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt))}M.setRenderTarget(St,At,Nt),M.setClearColor(H,z),qt!==void 0&&(Q.viewport=qt),M.toneMapping=zt}function li(L,X,et){let Q=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Mt=L.length;tt<Mt;tt++){let Ct=L[tt],{object:St,geometry:At,group:Nt}=Ct,zt=Ct.material;zt.allowOverride===!0&&Q!==null&&(zt=Q),St.layers.test(et.layers)&&mn(St,X,et,At,zt,Nt)}}function mn(L,X,et,Q,tt,Mt){I!==null&&tt.isNodeMaterial&&I.setObject(L,tt),L.onBeforeRender(M,X,et,Q,tt,Mt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),tt.onBeforeRender(M,X,et,Q,L,Mt),tt.transparent===!0&&tt.side===ze&&tt.forceSinglePass===!1?(tt.side=Le,tt.needsUpdate=!0,M.renderBufferDirect(et,X,Q,tt,L,Mt),tt.side=vi,tt.needsUpdate=!0,M.renderBufferDirect(et,X,Q,tt,L,Mt),tt.side=ze):M.renderBufferDirect(et,X,Q,tt,L,Mt),L.onAfterRender(M,X,et,Q,tt,Mt)}function Ii(L){let X=0;for(let et of L)et.texture!==null&&X++;return X}function Pi(L,X,et){X.isScene!==!0&&(X=Re);let Q=Ot.get(L),tt=y.state.lights,Mt=y.state.shadowsArray,Ct=tt.state.version,St=at.getParameters(L,tt.state,Mt,X,et,y.state.lightProbeGridArray),At=at.getProgramCacheKey(St),Nt=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let zt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=F.get(L.envMap||Q.environment,zt),Q.envMapRotation=Q.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Nt===void 0&&(L.addEventListener("dispose",It),Nt=new Map,Q.programs=Nt,Q.programVariants=new Map);let qt=Nt.get(At);if(qt!==void 0){if(Q.currentProgram===qt&&Q.lightsStateVersion===Ct)return Ki(L,St),qt}else St.uniforms=at.getUniforms(L),I!==null&&L.isNodeMaterial&&I.build(L,et,St),L.onBeforeCompile(St,M),qt=at.acquireProgram(St,At),Nt.set(At,qt),Q.uniforms=St.uniforms;let Pt=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),Ki(L,St),Q.needsLights=Cr(L),Q.lightsStateVersion=Ct,Q.needsLights&&(Pt.ambientLightColor.value=tt.state.ambient,Pt.sunLights.value=tt.state.sun,Pt.sunLightShadows.value=tt.state.sunShadow,Pt.directionalLights.value=tt.state.directional,Pt.directionalLightShadows.value=tt.state.directionalShadow,Pt.spotLights.value=tt.state.spot,Pt.spotLightShadows.value=tt.state.spotShadow,Pt.rectAreaLights.value=tt.state.rectArea,Pt.ltc_1.value=tt.state.rectAreaLTC1,Pt.ltc_2.value=tt.state.rectAreaLTC2,Pt.pointLights.value=tt.state.point,Pt.pointLightShadows.value=tt.state.pointShadow,Pt.hemisphereLights.value=tt.state.hemi,Pt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Pt.sunShadowCascade.value=tt.state.sunShadowCascade,Pt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Pt.spotLightMatrix.value=tt.state.spotLightMatrix,Pt.spotLightMap.value=tt.state.spotLightMap,Pt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Ii(y.state.lightProbeGridArray),Q.currentProgram=qt,Q.uniformsList=null,qt}function Ds(L,X,et,Q,tt){let Mt=Ot.get(L),Ct=Mt.currentProgram.id+","+Q+","+tt,St=Mt.programVariants.get(Ct);return St===void 0?(St=Pi(L,X,et),Mt.programVariants.set(Ct,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Q,Mt.toneMapping=tt),St}function qn(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=ws.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Ki(L,X){let et=Ot.get(L);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Ns(L,X,et,Q,tt){X.isScene!==!0&&(X=Re),Bt.resetTextureUnits();let Mt=X.fog,Ct=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,St=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:te.workingColorSpace,At=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Nt=F.get(Q.envMap||Ct,At),zt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,qt=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Pt=!!et.morphAttributes.position,$t=!!et.morphAttributes.normal,Me=!!et.morphAttributes.color,he=kn;Q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(he=M.toneMapping);let me=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Xe=me!==void 0?me.length:0,Lt=Ot.get(Q),Je=y.state.lights;if(Ut===!0&&(Ht===!0||L!==G)){let _e=L===G&&Q.id===k;rt.setState(Q,L,_e)}let ce=!1,Li=!1;Q.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Je.state.version||tt.isBatchedMesh&&Lt.batching===!1||!tt.isBatchedMesh&&Lt.batching===!0||tt.isBatchedMesh&&Lt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Lt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Lt.instancing===!1||!tt.isInstancedMesh&&Lt.instancing===!0||tt.isSkinnedMesh&&Lt.skinning===!1||!tt.isSkinnedMesh&&Lt.skinning===!0||tt.isInstancedMesh&&Lt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Lt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Lt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Lt.instancingMorph===!1&&tt.morphTexture!==null||Lt.envMap!==Nt||Q.fog===!0&&Lt.fog!==Mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==qt||Lt.morphTargets!==Pt||Lt.morphNormals!==$t||Lt.morphColors!==Me||Lt.morphTargetsCount!==Xe||Lt.numLightProbeGrids!==Ii(y.state.lightProbeGridArray)?ce=!0:(Lt.outputColorSpace!==St||Lt.toneMapping!==he)&&(Li=!0):(ce=!0,Lt.__version=Q.version);let qe=Lt.currentProgram;(ce===!0||Li===!0)&&(qe=Li===!0?Ds(Q,X,tt,St,he):Pi(Q,X,tt),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,qe,Lt));let Ir=!1,ci=!1,Di=!1,ae=qe.getUniforms(),Ge=Lt.uniforms;if(_t.useProgram(qe.program)&&(Ir=!0,ci=!0,Di=!0),Q.id!==k&&(k=Q.id,ci=!0),Ir||G!==L){_t.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ae.setValue(q,"projectionMatrix",L.projectionMatrix),ae.setValue(q,"viewMatrix",L.matrixWorldInverse);let Fe=ae.map.cameraPosition;Fe!==void 0&&Fe.setValue(q,fe.setFromMatrixPosition(L.matrixWorld)),Kt.logarithmicDepthBuffer&&ae.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ae.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,ci=!0,Di=!0)}if(Lt.needsLights&&(Je.state.sunShadowMap.length>0&&ae.setValue(q,"sunShadowMap",Je.state.sunShadowMap,Bt),Je.state.directionalShadowMap.length>0&&ae.setValue(q,"directionalShadowMap",Je.state.directionalShadowMap,Bt),Je.state.spotShadowMap.length>0&&ae.setValue(q,"spotShadowMap",Je.state.spotShadowMap,Bt),Je.state.pointShadowMap.length>0&&ae.setValue(q,"pointShadowMap",Je.state.pointShadowMap,Bt)),tt.isSkinnedMesh){ae.setOptional(q,tt,"bindMatrix"),ae.setOptional(q,tt,"bindMatrixInverse");let _e=tt.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ae.setValue(q,"boneTexture",_e.boneTexture,Bt))}tt.isBatchedMesh&&(ae.setOptional(q,tt,"batchingTexture"),ae.setValue(q,"batchingTexture",tt._matricesTexture,Bt),ae.setOptional(q,tt,"batchingIdTexture"),ae.setValue(q,"batchingIdTexture",tt._indirectTexture,Bt),ae.setOptional(q,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ae.setValue(q,"batchingColorTexture",tt._colorsTexture,Bt));let Mn=et.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&V.update(tt,et,qe),(ci||Lt.receiveShadow!==tt.receiveShadow)&&(Lt.receiveShadow=tt.receiveShadow,ae.setValue(q,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Nx()),ci){if(ae.setValue(q,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&Ji(Ge,Di),Mt&&Q.fog===!0&&yt.refreshFogUniforms(Ge,Mt),yt.refreshMaterialUniforms(Ge,Q,Y,Z,y.state.transmissionRenderTarget[L.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let _e=A,Fe=0;for(let Dn of y.state.lightProbeGridArray)Dn.texture!==null&&(_e.textures[Fe]=Dn.texture,_e.min[Fe]=Dn.boundingBox.min,_e.max[Fe]=Dn.boundingBox.max,_e.resolution[Fe]=Dn.resolution,_e.intensity[Fe]=Dn.intensity,Fe++);for(let Dn in _e)_e[Dn].length=Fe;Ge.probesSH.value=_e.textures,Ge.probesMin.value=_e.min,Ge.probesMax.value=_e.max,Ge.probesResolution.value=_e.resolution,Ge.probesIntensity.value=_e.intensity}ws.upload(q,qn(Lt),Ge,Bt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ws.upload(q,qn(Lt),Ge,Bt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ae.setValue(q,"center",tt.center),ae.setValue(q,"modelViewMatrix",tt.modelViewMatrix),ae.setValue(q,"normalMatrix",tt.normalMatrix),ae.setValue(q,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let _e=Q.uniformsGroups;for(let Fe=0,Dn=_e.length;Fe<Dn;Fe++){let dh=_e[Fe];wt.update(dh,qe),wt.bind(dh,qe)}}return qe}function Ji(L,X){L.ambientLightColor.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function Cr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(L,X,et){let Q=Ot.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ot.get(L.texture).__webglTexture=X,Ot.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let et=Ot.get(L);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,et=0){B=L,O=X,D=et;let Q=null,tt=!1,Mt=!1;if(L){let St=Ot.get(L);if(St.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(q.FRAMEBUFFER,St.__webglFramebuffer),nt.copy(L.viewport),W.copy(L.scissor),U=L.scissorTest,_t.viewport(nt),_t.scissor(W),_t.setScissorTest(U),k=-1;return}else if(St.__webglFramebuffer===void 0)Bt.setupRenderTarget(L);else if(St.__hasExternalTextures)Bt.rebindTextures(L,Ot.get(L.texture).__webglTexture,Ot.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let zt=L.depthTexture;if(St.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(L.width!==zt.image.width||L.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(L)}}let At=L.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Mt=!0);let Nt=Ot.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Nt[X])?Q=Nt[X][et]:Q=Nt[X],tt=!0):L.samples>0&&Bt.useMultisampledRTT(L)===!1?Q=Ot.get(L).__webglMultisampledFramebuffer:Array.isArray(Nt)?Q=Nt[et]:Q=Nt,nt.copy(L.viewport),W.copy(L.scissor),U=L.scissorTest}else nt.copy(ot).multiplyScalar(Y).round(),W.copy(ut).multiplyScalar(Y).round(),U=mt;if(et!==0&&(Q=b),_t.bindFramebuffer(q.FRAMEBUFFER,Q)&&_t.drawBuffers(L,Q),_t.viewport(nt),_t.scissor(W),_t.setScissorTest(U),tt){let St=Ot.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,St.__webglTexture,et)}else if(Mt){let St=X;for(let At=0;At<L.textures.length;At++){let Nt=Ot.get(L.textures[At]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+At,Nt.__webglTexture,et,St)}}else if(L!==null&&et!==0){let St=Ot.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,St.__webglTexture,et)}k=-1};function Ce(L){let X=Ot.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=Kt.textureFormatReadable(L.format),X.__typeReadable=Kt.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,et,Q,tt,Mt,Ct,St=0){if(!(L&&L.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct]),Array.isArray(At)&&(At=At[0]),At){let Nt=_t.getBoundFramebuffer(q.READ_FRAMEBUFFER);_t.bindFramebuffer(q.READ_FRAMEBUFFER,At);try{let zt=L.textures[St],qt=zt.format,Pt=zt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);let $t=Ce(zt);if($t.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-Q&&et>=0&&et<=L.height-tt&&q.readPixels(X,et,Q,tt,gt.convert(qt),gt.convert(Pt),Mt)}finally{_t.bindFramebuffer(q.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(L,X,et,Q,tt,Mt,Ct,St=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct]),Array.isArray(At)&&(At=At[0]),At)if(X>=0&&X<=L.width-Q&&et>=0&&et<=L.height-tt){let Nt=_t.getBoundFramebuffer(q.READ_FRAMEBUFFER);_t.bindFramebuffer(q.READ_FRAMEBUFFER,At);let zt=L.textures[St],qt=zt.format,Pt=zt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);let $t=Ce(zt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Me),q.bufferData(q.PIXEL_PACK_BUFFER,Mt.byteLength,q.STREAM_READ),q.readPixels(X,et,Q,tt,gt.convert(qt),gt.convert(Pt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(q.READ_FRAMEBUFFER,Nt);let he=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await yu(q,he,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Me),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Mt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Me),q.deleteSync(he),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,et=0){let Q=Math.pow(2,-et),tt=Math.floor(L.image.width*Q),Mt=Math.floor(L.image.height*Q),Ct=X!==null?X.x:0,St=X!==null?X.y:0;Bt.setTexture2D(L,0),_t.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,et,0,0,Ct,St,tt,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(L,X,et=null,Q=null,tt=0,Mt=0){let Ct,St,At,Nt,zt,qt,Pt,$t,Me,he=L.isCompressedTexture?L.mipmaps[Mt]:L.image;if(et!==null)Ct=et.max.x-et.min.x,St=et.max.y-et.min.y,At=et.isBox3?et.max.z-et.min.z:1,Nt=et.min.x,zt=et.min.y,qt=et.isBox3?et.min.z:0;else{let ae=Math.pow(2,-tt);Ct=Math.floor(L.width*ae),St=Math.floor(L.height*ae),L.isDataArrayTexture?At=he.depth:L.isData3DTexture?At=Math.floor(he.depth*ae):At=1,Nt=0,zt=0,qt=0}Q!==null?(Pt=Q.x,$t=Q.y,Me=Q.z):(Pt=0,$t=0,Me=0);let me=gt.convert(X.format),Xe=gt.convert(X.type),Lt;X.isData3DTexture?(Bt.setTexture3D(X,0),Lt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Bt.setTexture2DArray(X,0),Lt=q.TEXTURE_2D_ARRAY):(Bt.setTexture2D(X,0),Lt=q.TEXTURE_2D),_t.activeTexture(q.TEXTURE0),_t.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),_t.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_t.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let Je=_t.getParameter(q.UNPACK_ROW_LENGTH),ce=_t.getParameter(q.UNPACK_IMAGE_HEIGHT),Li=_t.getParameter(q.UNPACK_SKIP_PIXELS),qe=_t.getParameter(q.UNPACK_SKIP_ROWS),Ir=_t.getParameter(q.UNPACK_SKIP_IMAGES);_t.pixelStorei(q.UNPACK_ROW_LENGTH,he.width),_t.pixelStorei(q.UNPACK_IMAGE_HEIGHT,he.height),_t.pixelStorei(q.UNPACK_SKIP_PIXELS,Nt),_t.pixelStorei(q.UNPACK_SKIP_ROWS,zt),_t.pixelStorei(q.UNPACK_SKIP_IMAGES,qt);let ci=L.isDataArrayTexture||L.isData3DTexture,Di=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let ae=Ot.get(L),Ge=Ot.get(X),Mn=Ot.get(ae.__renderTarget),_e=Ot.get(Ge.__renderTarget);_t.bindFramebuffer(q.READ_FRAMEBUFFER,Mn.__webglFramebuffer),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Fe=0;Fe<At;Fe++)ci&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,tt,qt+Fe),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ot.get(X).__webglTexture,Mt,Me+Fe)),q.blitFramebuffer(Nt,zt,Nt+Ct,zt+St,Pt,$t,Pt+Ct,$t+St,q.DEPTH_BUFFER_BIT,q.NEAREST);_t.bindFramebuffer(q.READ_FRAMEBUFFER,null),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(tt!==0||L.isRenderTargetTexture||Ot.has(L)){let ae=Ot.get(L),Ge=Ot.get(X);_t.bindFramebuffer(q.READ_FRAMEBUFFER,C),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let Mn=0;Mn<At;Mn++)ci?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ae.__webglTexture,tt,qt+Mn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ae.__webglTexture,tt),Di?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ge.__webglTexture,Mt,Me+Mn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ge.__webglTexture,Mt),tt!==0?q.blitFramebuffer(Nt,zt,Nt+Ct,zt+St,Pt,$t,Pt+Ct,$t+St,q.COLOR_BUFFER_BIT,q.NEAREST):Di?q.copyTexSubImage3D(Lt,Mt,Pt,$t,Me+Mn,Nt,zt,Ct,St):q.copyTexSubImage2D(Lt,Mt,Pt,$t,Nt,zt,Ct,St);_t.bindFramebuffer(q.READ_FRAMEBUFFER,null),_t.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Di?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Lt,Mt,Pt,$t,Me,Ct,St,At,me,Xe,he.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Lt,Mt,Pt,$t,Me,he.width,he.height,At,me,he.data):q.texSubImage3D(Lt,Mt,Pt,$t,Me,Ct,St,At,me,Xe,he):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Mt,Pt,$t,Ct,St,me,Xe,he.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Mt,Pt,$t,he.width,he.height,me,he.data):q.texSubImage2D(q.TEXTURE_2D,Mt,Pt,$t,Ct,St,me,Xe,he);_t.pixelStorei(q.UNPACK_ROW_LENGTH,Je),_t.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ce),_t.pixelStorei(q.UNPACK_SKIP_PIXELS,Li),_t.pixelStorei(q.UNPACK_SKIP_ROWS,qe),_t.pixelStorei(q.UNPACK_SKIP_IMAGES,Ir),Mt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Lt),_t.unbindTexture()},this.initRenderTarget=function(L){Ot.get(L).__webglFramebuffer===void 0&&Bt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Bt.setTextureCube(L,0):L.isData3DTexture?Bt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Bt.setTexture2DArray(L,0):Bt.setTexture2D(L,0),_t.unbindTexture()},this.resetState=function(){O=0,D=0,B=null,_t.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Go={uT:{value:0},uRes:{value:new Qt(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new Jt},uTop:{value:new Jt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02}},Pn=Go,Es=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},id="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",Ux=.3,sd=()=>new Be({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Go),side:ze,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${id}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=uPx*iG.y*clamp(9./z,.62,1.7);vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),Fx=()=>new Be({uniforms:Object.assign({uSway:{value:0}},Go),side:ze,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,extensions:{derivatives:!0},vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway;varying vec3 vP,vF;varying float vZ;${id}void main(){vF=fc;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;vec4 v=viewMatrix*p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`#define FACE ${Ux}
uniform vec3 uBg,uTop;uniform float uFog,uDay;varying vec3 vP,vF;varying float vZ;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));vec3 b=vF.x<0.?uBg:mix(uBg,vF,FACE);vec3 c=uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l);gl_FragColor=vec4(mix(uBg,c,exp(-uFog*vZ*.8)),1.);}`}),yn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,r||this.w),this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let a=s??this.grp;return this.pg.push(a,a,a),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(o,c,h)=>[t+o*r+h*a,e+c,n-o*a+h*r]}box(t,e,n,s,r,a,o,c,h){h=h||{};let d=this.put(t,e,n,o),m=s/2,l=a/2,f=h.slope||0,g=this.fc,v=[d(-m,0,-l),d(m,0,-l),d(m,0,l),d(-m,0,l),d(-m,r,-l),d(m,r,-l),d(m,r+f,l),d(-m,r+f,l)];c&&(this.fc=c);for(let x of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...x.map(_=>v[_]),h.g);if(this.fc=g,c)for(let[x,_]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!h.flat||x>3||_>3)&&this.line(v[x],v[_],c,h.g,h.w);return d}tube(t,e,n,s,r,a,o,c,h){h=h||{};let d=this.fc;c&&(this.fc=c);let m=(l,f,g)=>{let v=(g/o+(h.turn||0))*Math.PI*2;return[t+Math.sin(v)*l,e+f,n+Math.cos(v)*l]};for(let l=0;l<o;l++){let f=m(s,0,l),g=m(s,0,l+1),v=m(r,a,l+1),x=m(r,a,l);h.open||this.quad(f,g,v,x,h.g),c&&(s&&this.line(f,g,c,h.g,h.w),r&&this.line(x,v,c,h.g,h.w),h.skip&&l%h.skip||this.line(f,x,c,h.g,h.w))}return this.fc=d,this}ring(t,e,n,s,r,a){let o=Array.from({length:n},(c,h)=>{let d=h/n*Math.PI*2;return t(Math.cos(d)*e,Math.sin(d)*e)});return this.poly(o,s,!0,r,a)}land(t,e,n,s){let r=(o,c)=>[t.x0+o*t.step,t.h[c*t.nx+o],t.z0+c*t.step],a=this.fc;for(let o=0;o<t.nz-1;o++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c])||a,this.tri(r(c,o),r(c,o+1),r(c+1,o),s).tri(r(c+1,o),r(c,o+1),r(c+1,o+1),s);this.fc=a;for(let o=0;o<t.nz;o++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&o%e===0){let h=n(t.x0+(c+.5)*t.step,t.z0+o*t.step,t.h[o*t.nx+c]);h&&this.line(r(c,o),r(c+1,o),h,s)}if(o<t.nz-1&&c%e===0){let h=n(t.x0+c*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c]);h&&this.line(r(c,o),r(c,o+1),h,s)}}return this}mesh(t){t=t||{};let e=new He;if(this.p.length){let r=new We;r.setAttribute("position",new Se(this.p,3)),r.setAttribute("fc",new Se(this.pc,3)),r.setAttribute("g",new Se(this.pg,1));let a=new Ie(r,Fx());a.material.uniforms.uSway.value=t.sway||0,a.frustumCulled=!!t.cull,a.matrixAutoUpdate=!t.still,e.add(a)}let n=new ys;n.setAttribute("position",new Se([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("iA",new Qn(new Float32Array(this.a),3)),n.setAttribute("iB",new Qn(new Float32Array(this.b),3)),n.setAttribute("iC",new Qn(new Float32Array(this.c),3)),n.setAttribute("iG",new Qn(new Float32Array(this.g),2)),n.instanceCount=this.a.length/3;let s=new Ie(n,sd());return s.material.uniforms.uSway.value=t.sway||0,s.frustumCulled=!1,s.renderOrder=1,e.add(s),e.lines=s,e.count=n.instanceCount,e}},Vo=class{constructor(t){this.max=t;let e=this.geo=new ys;e.setAttribute("position",new Se([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Qn(new Float32Array(t*s),s);r.setUsage(hc),e.setAttribute(n,r)}this.mesh=new Ie(e,sd()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function rd(){let i=new Ie(new ir(1,24,16),new Be({uniforms:Go,side:Le,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var Rs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Cs=Math.PI*2,Ho=(i,t,e)=>i+(t-i)*e,Wn=(i,t,e)=>i.map((n,s)=>Ho(n,t[s],e)),Ox=[1,1,1];function ad(i){let t=new Bo({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Ys,n=new Qe(55,1,.08,900),s=new Vo(6e3),r=rd(),a=new de;t.autoClear=!0,e.matrixWorldAutoUpdate=!0;let o=null,c=null,h=1.5,d=new Map,m=(y,u)=>{let p=new yn,T=y.col||u.lamp;if(y.r){for(let E of[(I,b)=>[I,b,0],(I,b)=>[0,I,b],(I,b)=>[I,0,b]])p.ring(E,y.r,14,T,0,1.1);p.fc=T,p.tube(0,-y.r*.7,0,y.r*.66,y.r*.93,y.r*.7,8).tube(0,0,0,y.r*.93,y.r*.66,y.r*.7,8)}else if(y.cone)p.tube(0,-y.hy,0,y.hx,.03,y.hy*2,8,T,{w:1.1}).tube(0,-y.hy*.1,0,y.hx*.56,y.hx*.42,.1,8,T);else{let E=y.hx,I=y.hy,b=y.hz;p.box(0,-I,0,E*2,I*2,b*2,0,T,{w:1.1}),p.line([-E,-I,b],[E,I,b],T).line([-E,-I,-b],[E,I,-b],T)}let M=p.mesh();return M.matrixAutoUpdate=!1,M};function l(y){if(o){e.remove(o.root);for(let C of[...o.mills,...o.props])C.traverse(N=>{N.geometry&&(N.geometry.dispose(),N.material.dispose())})}let u=y.w,p=u.pal,T=new He,E=d.get(y.k);E||(E=new He,E.add(u.frame.mesh({still:!0})),u.weed&&E.add(u.weed.mesh({sway:u.weedBase||0})),d.set(y.k,E)),T.add(E);let I=(u.mills||[]).map(C=>{let N=C.frame.mesh();return N.position.set(C.x,C.y,C.z),N.rotation.y=C.yaw||0,N.rotation.order="YXZ",T.add(N),N}),b=u.props.map(C=>{let N=m(C,p);return T.add(N),N});Pn.uBg.value.setRGB(...p.bg),Pn.uTop.value.setRGB(...p.top),Pn.uFog.value=p.fog,Pn.uDay.value=p.day,Pn.uLit.value=[1,0,0,0,0,1,1,1],c&&f(p),e.add(T),o={G:y,root:T,mills:I,props:b}}let f=y=>{c.look.uInk.value.setRGB(...y.hero),c.look.uBg.value.setRGB(...y.bg),c.look.uFace?c.look.uFace.value=.32:c.look.uTint.value=y.day?.25:1,c.bikeMat.color.setRGB(...y.lamp,je)};function g(y){c&&e.remove(c.root),c=y,e.add(y.root),o&&f(o.G.w.pal)}let v=(y,u,p,T,M,E,I,b,C,N)=>{let O=[],D=Math.cos(T),B=Math.sin(T);for(let k=0;k<E;k++){let G=k/E*Cs+(N||0),nt=Math.cos(G)*M,W=Math.sin(G)*M;O.push(C?[y+nt,u,p+W]:[y+nt*D,u+W,p-nt*B])}return s.poly(O,I,!0,b),O};function x(y,u,p,T,M){let E=y.col||M.lamp,I=y.y+(y.float?0:1.25)+Math.sin(T*1.8+y.x)*.08,b=u?.46:.34,C=[];for(let B=0;B<6;B++){let k=B/6*Cs+T*.9;C.push([y.x+Math.cos(k)*b,I,y.z+Math.sin(k)*b])}let N=[y.x,I+b*1.6,y.z],O=[y.x,I-b*1.6,y.z],D=u?M.lamp:E;s.poly(C,D,!0,1.4);for(let B of C)s.line(B,N,D,1.4),s.line(B,O,D,1.4);if(u)for(let B=0;B<3;B++){let k=.9+B*.7+(1-p)*3;v(y.x,I-.9+B*.08,y.z,0,k,26,Wn(M.lamp,M.bg,B*.28),1.2,!0,T*(.2+B*.1))}else{let B=y.float?14:34;for(let k=0;k<4;k++){let G=k/4*Cs+.4;s.line([y.x+Math.cos(G)*.14,I+1,y.z+Math.sin(G)*.14],[y.x+Math.cos(G)*.14,I+B,y.z+Math.sin(G)*.14],Wn(E,M.bg,.35),1)}}}function _(y,u,p,T){let M=Wn(T.ink,T.lamp,u),E=y.y+(y.up?0:y.r*.86);for(let I=0;I<2+Math.round(u*2);I++){let b=v(y.x,E,y.z,y.yaw||0,y.r-I*.3,32,I?Wn(M,T.bg,I*.2):M,I?1:2,y.up,p*(I%2?-.5:.35)*u);if(I===1)for(let C=0;C<32;C+=4){let N=b[C];s.line(N,[Ho(N[0],y.x,.12),Ho(N[1],E,.12),Ho(N[2],y.z,.12)],M,1)}}if(u>.05)for(let I=0;I<6;I++){let b=I/6*Cs;s.line([y.x+Math.cos(b)*.2,E+y.r+1,y.z+Math.sin(b)*.2],[y.x+Math.cos(b)*.2,E+y.r+1+30*u,y.z+Math.sin(b)*.2],Wn(T.lamp,T.bg,.3),1)}}function w(y,u,p){for(let T of y.fish||[]){let M=T.a+u*T.v;for(let E=0;E<T.n;E++){let I=M-E*.055+Math.sin(E*5.3)*.05,b=T.r+Math.sin(E*2.7)*1.8,C=Math.cos(I)*b,N=Math.sin(I)*b,O=T.y+Math.sin(E*1.9+u*.6)*1.1,D=Math.sign(T.v),B=-Math.sin(I)*D,k=Math.cos(I)*D,G=Math.sin(u*7+E)*.07,nt=[C+B*.24,O,N+k*.24],W=[C-B*.2,O,N-k*.2],U=p.fish;s.line(nt,[C,O+.1,N],U,1),s.line([C,O+.1,N],W,U,1),s.line(W,[C,O-.1,N],U,1),s.line([C,O-.1,N],nt,U,1);let H=[C-B*.38-k*G,O,N-k*.38+B*G];s.line(W,[H[0],O+.12,H[2]],U,1),s.line(W,[H[0],O-.12,H[2]],U,1)}}for(let T of y.jelly||[]){let M=1+.16*Math.sin(u*1.6+T.p),E=T.y+Math.sin(u*.5+T.p)*.9,I=T.r*M,b=T.r*.8/M,C=p.jelly;v(T.x,E,T.z,0,I,12,C,1.2,!0),v(T.x,E+b*.6,T.z,0,I*.78,12,Wn(C,p.bg,.3),1,!0);for(let N=0;N<6;N++){let O=N/6*Cs,D=Math.cos(O),B=Math.sin(O),k=[T.x+D*I,E,T.z+B*I],G=[T.x+D*I*.78,E+b*.6,T.z+B*I*.78];s.line(k,G,C,1),s.line(G,[T.x,E+b,T.z],C,1);let nt=[T.x+D*I*.7,E,T.z+B*I*.7];for(let W=1;W<5;W++){let U=[T.x+D*I*(.7-W*.07)+Math.sin(u*1.4+W+N)*.1*W,E-W*T.r*.55,T.z+B*I*(.7-W*.07)+Math.cos(u*1.2+W*.8+N)*.1*W];s.line(nt,U,Wn(C,p.bg,W*.16),.8),nt=U}}}if(y.whale){let T=y.whale,M=u*.035,E=[];for(let D=0;D<=12;D++){let B=D/12,k=M-B*.42,G=Math.sin(Math.min(1,B*1.25)*Math.PI)**.62*2.7+(B>.8?.28:.05),nt=T.y+Math.sin(u*.7-B*2.6)*B*1.6+Math.sin(u*.11)*3,W=[Math.cos(k)*T.r,nt,Math.sin(k)*T.r];E.push(Array.from({length:10},(U,H)=>{let z=H/10*Cs;return[W[0]+Math.cos(k)*Math.cos(z)*G,W[1]+Math.sin(z)*G*.86,W[2]+Math.sin(k)*Math.cos(z)*G]}))}let I=p.whale;E.forEach((D,B)=>{if(s.poly(D,Wn(I,p.bg,.25),!0,1),B)for(let k=0;k<10;k++)s.line(E[B-1][k],D[k],I,1.1)});let b=M-.42,C=T.y+Math.sin(u*.7-2.6)*1.6+Math.sin(u*.11)*3,N=(D,B,k)=>[Math.cos(b-D)*(T.r+B),C+k,Math.sin(b-D)*(T.r+B)],O=Math.sin(u*.7-3.2)*.9;for(let D of[1,-1])s.poly([N(0,0,0),N(.05,3.2*D,O),N(.09,3*D,O),N(.055,0,O*.6)],I,!1,1.3);for(let D of[1,-1]){let B=M-.13,k=(G,nt,W)=>[Math.cos(B-G)*(T.r+nt),T.y+Math.sin(u*.11)*3+W,Math.sin(B-G)*(T.r+nt)];s.poly([k(0,2.3*D,-1),k(.06,5.6*D,-2.4+Math.sin(u*.7)*.8),k(.1,5*D,-2.4+Math.sin(u*.7)*.8),k(.05,2.3*D,-1.2)],I,!0,1.2)}}}let S=[0,0,0,0,0];function A(y,u,p,T){let M=y.w,E=M.pal,I=1-Math.exp(-T/.6);Pn.uT.value=p,M.lights.forEach((C,N)=>{S[N+1]+=((u.lit.includes(N)?1:0)-S[N+1])*I,Pn.uLit.value[N+1]=S[N+1]});let b=u.lit.length>=M.lights.length?1:0;S[4]+=(b-S[4])*I,Pn.uLit.value[4]=S[4],o.mills.forEach((C,N)=>{C.rotation.z=p*(.7+N*.09)}),o.props.forEach((C,N)=>{let O=M.props[N];if(C.visible=Math.abs(O.c[0]-n.position.x)+Math.abs(O.c[2]-n.position.z)<150,!!C.visible){if(O.r)C.matrix.compose(new $(...O.c),new nn(...O.rot),new $(1,1,1));else{let[D,B,k,G]=M.P.basis(O);C.matrix.set(D[0],B[0],k[0],G[0],D[1],B[1],k[1],G[1],D[2],B[2],k[2],G[2],0,0,0,1)}C.matrixWorldNeedsUpdate=!0}}),s.begin(),M.lights.forEach((C,N)=>x(C,u.lit.includes(N),S[N+1],p,E)),_(M.gate,S[4],p,E);for(let C of M.rings||[]){let N=C.hit!=null?Math.max(0,1-(y.t-C.hit)/.8):0;v(C.x,C.y,C.z,C.yaw,C.r+N*.7,28,Wn(E.lamp,E.day?E.ink:Ox,N),1.6+N*2),v(C.x,C.y,C.z,C.yaw,C.r*.86,28,Wn(E.lamp,E.bg,.45),1,!1,p)}w(M,p,E),s.end(),t.render(e,n)}let R=(y,u,p)=>{h=Math.min(p,window.devicePixelRatio||1),t.setPixelRatio(h),t.setSize(y,u,!1),n.aspect=y/u,Pn.uRes.value.set(y/2,u/2),Pn.uPx.value=.62};return e.add(r,s.mesh),{gl:t,cam:n,world:l,setHero:g,draw:A,size:R,reset:()=>S.fill(0)}}var Nc=(i,t,e)=>Math.max(t,Math.min(e,i)),Uc=i=>Math.atan2(Math.sin(i),Math.cos(i)),vr=(i,t)=>1-Math.exp(-i/t),Fc=(i,t,e)=>i+(t-i)*e,Bx={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Wo=.17;function od(){let i={yaw:0,pitch:Wo,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=Wo,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Uc(i.yaw+t),i.pitch=Nc(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-Wo,a=Math.cos(r),o=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],c=Math.hypot(...o);return c>1&&(o=o.map(h=>h/c)),{x:o[0],y:o[1],z:o[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Uc(i.yaw+Nc(Uc(t.yaw-i.yaw),-1.4,1.4)*vr(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(Wo-i.pitch)*vr(n,1.6))),i.y=t.air||t.mode==="swim"?Fc(i.y,t.y,vr(n,.08)):Fc(i.y,t.y,vr(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,o=t.aspect<1,c=Bx[a.mode],h=Nc((a.v-6)/10,0,1),d=i.yaw,m=i.pitch,l=(o?c[1]:c[0])+h*1.2;s&&(d=a.yaw+2.5+Math.sin(r*.13)*.35,m=.06,l=o?5.6:5);let f=[a.x,i.y+c[2],a.z],g=Math.cos(m),v=[f[0]-Math.sin(d)*g*l,f[1]+.3+Math.sin(m)*l,f[2]-Math.cos(d)*g*l],x=e.w.P.clear(f,v);i.k=Math.min(x,i.k+(x-i.k)*vr(n,.35));let _=f.map((S,A)=>Fc(S,v[A],i.k));_[1]=Math.max(_[1],e.w.P.at(_[0],_[2])+.3),e.w.water!=null&&(_[1]=Math.max(_[1],e.w.water+.35)),t.position.set(..._);let w=[f[0]+Math.sin(d)*1.6,f[1]+.1,f[2]+Math.cos(d)*1.6];s&&(w=o?[f[0],f[1]-1.35,f[2]]:[f[0]+Math.cos(d)*1.55,f[1]-.1,f[2]-Math.sin(d)*1.55]),t.lookAt(...w),t.fov=(o?62:52)+h*8,t.updateProjectionMatrix()},i}var ld={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function cd(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,a=d=>{n.delete(d.pointerId),s===d.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},o=i.canvas,c=i.stick.firstElementChild;o.addEventListener("pointerdown",d=>{if(i.on()){try{o.setPointerCapture(d.pointerId)}catch{}n.set(d.pointerId,[d.clientX,d.clientY]),d.pointerType!=="mouse"&&s===null&&d.clientX<innerWidth/2&&(s=d.pointerId,e.o=[d.clientX,d.clientY],i.stick.style.left=d.clientX+"px",i.stick.style.top=d.clientY+"px",c.style.transform="",i.stick.hidden=!1)}}),o.addEventListener("pointermove",d=>{let m=n.get(d.pointerId);if(m){if(d.pointerId===s){let l=(d.clientX-e.o[0])/52,f=(d.clientY-e.o[1])/52,g=Math.hypot(l,f);g>1&&(l/=g,f/=g),e.x=l,e.y=-f,c.style.transform=`translate(${l*40}px,${f*40}px)`}else{let l=3.4/Math.min(innerWidth,800);i.look(-(d.clientX-m[0])*l,(d.clientY-m[1])*l*.7)}n.set(d.pointerId,[d.clientX,d.clientY])}});for(let d of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(d,a);for(let[d,m]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(d,l=>{r=m,l.preventDefault()});i.button.addEventListener("contextmenu",d=>d.preventDefault()),addEventListener("keydown",d=>{if(!i.on()||d.ctrlKey||d.metaKey||d.altKey)return;let m=ld[d.code];!m||m==="act"&&d.target.closest&&d.target.closest("button")||(t[m]=1,d.preventDefault())}),addEventListener("keyup",d=>{let m=ld[d.code];m&&(t[m]=0)});let h=()=>{for(let d in t)t[d]=0;r=0;for(let d of[...n.keys()])a({pointerId:d})};return addEventListener("blur",h),document.addEventListener("visibilitychange",h),{calm:h,key:t,st:e,read(){let d=e.x+(t.d?1:0)-(t.a?1:0),m=e.y+(t.w?1:0)-(t.s?1:0),l=Math.hypot(d,m);l>1&&(d/=l,m/=l,l=1),l<.12&&(d=m=0);let f=t.slow?.3:1;return{x:d*f,y:m*f,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var I1=Lr(Oc()),P1=Lr(hd()),L1=Lr(ud()),D1=Lr(dd());var $o=i=>new $(i[0],i[1],i[2]),fn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new de().makeBasis(o,c,new $().crossVectors(o,c))};return new nn().setFromRotationMatrix(s($o(e),$o(n)).multiply(s($o(i),$o(t)).transpose()))};function fd(i){let t=i.humanoid,e=w=>t.getNormalizedBoneNode(w),n=w=>t.getRawBoneNode(w),s=w=>w.getWorldPosition(new $);i.scene.updateMatrixWorld(!0);let r={};for(let w of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[w]=s(n(w));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),c={},h=(w,S,A)=>{c[w]=S;let R=e(w);R&&R.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],l=[0,0,1],f=w=>w.map(S=>-S),g=(w,S,A)=>w.map((R,y)=>R+(S[y]-R)*A),v=(w,S)=>w.map((A,R)=>A-S[R]),x=(w,S)=>[w[1]*S[2]-w[2]*S[1],w[2]*S[0]-w[0]*S[2],w[0]*S[1]-w[1]*S[0]];function _(w,S){h("hips",fn(m,d,w.up,w.left)),h("spine",fn(m,d,g(w.up,w.cu,.4),g(w.left,w.cl,.35)),"hips"),h("chest",fn(m,d,g(w.up,w.cu,.8),g(w.left,w.cl,.7)),"spine"),h("upperChest",fn(m,d,w.cu,w.cl),"chest");let A=x(w.hu,w.hf);h("neck",fn(m,d,g(w.cu,w.hu,.5),g(w.cl,A,.5)),"upperChest"),h("head",fn(m,d,w.hu,A),"neck");for(let[y,u,p]of[["left","L",1],["right","R",-1]]){let T=v(w["kn"+u],w["hi"+u]),M=v(w["an"+u],w["kn"+u]),E=w.left,I=f(m);h(y+"UpperLeg",fn(I,d,T,E),"hips"),h(y+"LowerLeg",fn(I,d,M,E),y+"UpperLeg"),h(y+"Foot",fn(l,m,w["fw"+u],f(w["so"+u])),y+"LowerLeg"),h(y+"Toes",fn(l,m,w["tw"+u],g(f(w["so"+u]),m,.2)),y+"Foot");let b=v(w["el"+u],w["sh"+u]),C=w["fd"+u],N=[p,0,0],O=[0,-p,0],D=x(b,C);Math.hypot(...D)<.04&&(D=x(b,w.cf));let B=Math.max(0,b[1]/.25+.2)*.45,k=v(w["sh"+u],w.che),G=k[0]*w.cf[0]+k[1]*w.cf[1]+k[2]*w.cf[2],nt=g(g(w.cl.map(K=>K*p),w.cu,B-.06+(S.br||0)*.1),w.cf,G*3.2);h(y+"Shoulder",fn(N,l,nt,w.cf),"upperChest"),h(y+"UpperArm",fn(N,O,b,D),y+"Shoulder"),h(y+"LowerArm",fn(N,O,C,D),y+"UpperArm"),h(y+"Hand",c[y+"LowerArm"].clone(),y+"LowerArm");let W=S.open?.12:1;for(let K of["Index","Middle","Ring","Little"])for(let[Z,Y]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let J=e(y+K+Z);J&&J.rotation.set(0,0,-p*Y*W)}let U=e(y+"ThumbMetacarpal"),H=e(y+"ThumbProximal"),z=e(y+"ThumbDistal");U&&U.rotation.set(0,p*.35*W,-p*.25*W),H&&H.rotation.set(0,p*.55*W,0),z&&z.rotation.set(0,p*.6*W,0)}let R=((w.hiL[1]+w.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+w.pel[0]*a,o.y+R-r.leftUpperLeg.y,o.z+w.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:_}}var pd=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var zx=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],kx=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Vx=(i,t)=>{let e=0;for(let[n,s,r,a,o,c]of zx){let h=Math.abs(t-n);h>180&&(h=360-h),e+=c*Math.exp(-Math.pow(h/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var md=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Vx(t,Math.atan2(Math.abs(i)-.077,e-kx(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*pd(.16,.26,t)*(1-pd(.56,.63,t))};var Bc=Math.PI/2,Ln=(i,t,e)=>Math.max(t,Math.min(e,i)),Xi=(i,t,e)=>(e=Ln((e-i)/(t-i),0,1),e*e*(3-2*e)),Jo=(i,t)=>Math.exp(-i*i/(2*t*t)),ii=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],h=o-i[1],d=Math.hypot(c,h)||1e-9,m=t[0]-i[0],l=t[1]-i[1],f=Math.hypot(m,l),g=Math.acos(Ln((c*m+h*l)/(d*f),-1,1))*57.3;if(g>=n||d>=f*s)return[0,0,0];let v=Math.cos(g/n*Bc)**2,x=v*(d<f?Math.sin(d/f*Bc)**1.5:Math.cos((d-f)/(f*(s-1))*Bc)**1.2)*e*.001;return[-c/d*x,-h/d*x,d<f?r*.001*v*Math.sin(d/f*Math.PI):0]},rn=(i,t,e,n)=>(s,r)=>{let a=Jo(s-i[0],t)*Jo(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},bi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Gx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ri=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ko=ri.length,si=Object.fromEntries(ri.map((i,t)=>[i,t])),zc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Hx=([i,t,e,n,s,r,a,o,c,h])=>{let d=Math.min(12.5,s*1e3),m=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),l=[.06,t-.016],f=[.058,r+.002];return{frontM:ii([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ii([c-.004,h+.06],[c-.012,h+.002],5,34,1.35),corr:bi(ii([.002,o-.02],[a+.01,o],5.2,42,1.55),rn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:bi(ii([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),rn([.004,t+.006],.006,.006,[0,0,.8])),palp:bi(rn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),rn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:bi(rn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),rn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),rn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),rn([c,h],.014,.008,[-.4,-1,0])),lev:rn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:bi(ii(l,[s,r],d*.62,40,m(l),1.2),rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:bi(ii([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:ii(f,[s,r],d*.42,30,m([.058,r])),dep:ii([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:ii([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:bi(rn([0,r-.02],.012,.008,[0,3.4,1]),rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,v)=>{let x=1-Xi(.012,.03,Math.hypot(g,(v-r)*1.6));return[-g*.3*x,-(v-r)*.18*x,1.6*.001*x*Jo(g,.012)]},mass:bi(rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,v)=>{let x=(1-Xi(.01,.022,Math.abs(g)))*Jo(v-r,.007);return[0,-(v-r)*.38*x,-.4*.001*x]}),jaw:(g,v)=>{let x=Xi(r-.002,r-.03,v)*(1-Xi(.045,.07,Math.abs(g)));return[0,-6*.001*x,-1.2*.001*x]}}},Wx={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Xx(i,t){let e=1-Ln(i.mouth*1.6,0,1),n=Math.max(Xi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[si[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Ln(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Mr=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function gd(i,t,e){let n=Gx[i.id],s=Wx[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,c=t.attributes.shade.array,h=t.attributes.si.array,d=t.attributes.mb.array,m=t.attributes.ma.array,l=t.attributes.sway.array,f=[],g=[];for(let Z=0;Z<r;Z++){if(h[Z*4]!==5||l[Z])continue;let Y=Mr(c,Z,255,210,200)?0:Mr(c,Z,220,211,220)?1:Mr(c,Z,255,255,255)?2:Mr(c,Z,200,154,154)?3:Mr(c,Z,240,232,232)?4:-1;Y>=0&&(f.push(Z),g.push(Y))}let v=f.length;if(!v)return null;let x=(Z,Y)=>i.lo[Y]+a[Z*3+Y]/65535*(i.hi[Y]-i.lo[Y]),_=f.map(Z=>x(Z,0)),w=f.map(Z=>x(Z,1)),S=f.map(Z=>x(Z,2)),A=[];for(let Z=0;Z<v;Z++)!g[Z]&&S[Z]>-.02&&o[f[Z]*3+2]>20&&A.push(Z);let R=(Z,Y)=>{let J=0,lt=0;for(let ot of A){let ut=(_[ot]-Z)**2+(w[ot]-Y)**2+4e-6,mt=1/(ut*ut);J+=mt*S[ot],lt+=mt}return J/lt},y=.004,u=Hx(n),p=ri.map(()=>[]);for(let Z=0;Z<v;Z++){let Y=_[Z],J=w[Z],lt=S[Z];if(lt<-.045||g[Z]===4)continue;let ot=Xi(-.045,-.01,lt),ut=null,mt=0;ri.forEach((ft,pt)=>{if(!(g[Z]===1&&ft!=="palp"&&ft!=="orb"&&ft!=="lev"))for(let Ut of[1,-1]){let Ht=Xi(-.004,.004,Ut*Y)*ot;if(!Ht)continue;let Ft=u[ft](Ut*Y,J),fe=Ft[0]*Ut*Ht*zc[pt],ne=Ft[1]*Ht*zc[pt];Math.abs(fe)+Math.abs(ne)+Math.abs(Ft[2])<2e-5||(ut===null&&(ut=lt>0?(R(Y+y,J)-R(Y-y,J))/(2*y):0,mt=lt>0?(R(Y,J+y)-R(Y,J-y))/(2*y):0),p[pt].push(Z,Ut>0?0:1,fe,ne,Ft[2]*Ht*zc[pt]+Ln(ut,-1.5,1.5)*fe+Ln(mt,-1.5,1.5)*ne))}})}let T=p.map(Z=>Float32Array.from(Z)),M=new Float32Array(v*3),E=new Float32Array(v*3);f.forEach((Z,Y)=>{for(let J=0;J<3;J++)M[Y*3+J]=d[Z*3+J]/127*i.mo,E[Y*3+J]=m[Z*3+J]/127*i.mo});let I=new e(new Float32Array(r*3),3);I.setUsage(35048),t.setAttribute("mb",I);let b=[];{let Z=f[0],Y=Z;for(let J of f)J>Y+40&&(b.push([Z*3,(Y-Z+1)*3]),Z=J),Y=J;b.push([Z*3,(Y-Z+1)*3])}let C=new Float32Array(Ko),N=new Float32Array(Ko),O=new Float32Array(v*3),D={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},B=Math.min(1,(n[3]/.014)**1.5),k=ri.map(Z=>(s.g[Z]||1)*(Z==="palp"?B:1)),G=ri.map(Z=>s.r[Z]||0),nt=ri.map(Z=>s.lr&&s.lr[Z]||[1,1]),W=s.r.close||0,U=ri.map(Z=>s.e&&s.e[Z]||0),H=r*7%10,z=0,K=(Z,Y)=>{O.fill(0);let J=[0,0],lt=1-z;for(let mt=0;mt<2;mt++)J[mt]=Ln(W*lt+Z[si.orb]*.42+Z[si.palp]*.22-Z[si.lev]*.15,-.12,1)*(1-Y)+Y;let ot=Z[si.jaw]*.84;for(let mt=0;mt<v;mt++){let ft=_[mt]>0?J[0]:J[1];for(let pt=0;pt<3;pt++)O[mt*3+pt]=M[mt*3+pt]*ft+E[mt*3+pt]*ot;g[mt]===4&&(O[mt*3+2]=-.0024-.0016*Math.max(0,ft))}for(let mt=0;mt<Ko;mt++){let ft=Z[mt];if(ft<.004)continue;let pt=T[mt],Ut=Math.min(1.5,ft*nt[mt][0]),Ht=Math.min(1.5,ft*nt[mt][1]);for(let Ft=0;Ft<pt.length;Ft+=5){let fe=pt[Ft]*3,ne=pt[Ft+1]?Ht:Ut;O[fe]+=pt[Ft+2]*ne,O[fe+1]+=pt[Ft+3]*ne,O[fe+2]+=pt[Ft+4]*ne}}let ut=I.array;for(let mt=0;mt<v;mt++){let ft=f[mt]*3;ut[ft]=O[mt*3],ut[ft+1]=O[mt*3+1],ut[ft+2]=O[mt*3+2]}I.clearUpdateRanges();for(let[mt,ft]of b)I.addUpdateRange(mt,ft);I.needsUpdate=!0};return{now:N,count:v,names:ri,write:K,drive(Z,Y){for(let lt in D)D[lt]=Ln(Z[lt]||0,0,1);Xx(D,C),H+=Y,z+=(Ln(D.ef*1.3+D.joy+D.grit+D.wow,0,1)-z)*(Y>0?Math.min(1,Y*4):1);let J=1+.07*Math.sin(H*31)*D.ef;for(let lt=0;lt<Ko;lt++){let ot=Ln((C[lt]*k[lt]+U[lt]*D.ef)*1.2*(lt===si.mass||lt===si.palp?J:1)+G[lt]*(1-.6*z)*(lt===si.zyg?1-D.ef:1),0,1.4),ut=ot>N[lt];N[lt]+=(ot-N[lt])*(Y>0?Math.min(1,Y*(lt===si.jaw?22:ut?12:4)):1)}K(N,Ln(Z.blink||0,0,1))}}}var Ti=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Ti.push(i+t);var jo=Ti.length,wi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){wi[i+"Shoulder"]="upperChest",wi[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])wi[i+t]=i+e}function qx(i){let t={},e=new sn;for(let s of Ti){let r=t[s]=new sn,a=i[s],o=wi[s]?i[wi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(wi[s]?t[wi[s]]:e).add(r)}let n=fd({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),Ti.forEach((o,c)=>{let h=t[o].matrixWorld.elements,d=i[o],m=c*12;for(let l=0;l<3;l++){let f=h[l],g=h[4+l],v=h[8+l];a[m+l*4]=f,a[m+l*4+1]=g,a[m+l*4+2]=v,a[m+l*4+3]=h[12+l]-(f*d[0]+g*d[1]+v*d[2])}})}}var Vc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${jo*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,xd=Vc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Yx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,_d=Yx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Zx=Vc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",$x="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Kx={uKey:{value:new $(-.38,.66,.65)},uKeyC:{value:new $(.86,.8,.8)},uAmb:{value:new $(.2,.2,.27)},uRim:{value:new $(.1,.12,.3)},uFog:{value:0},uFogC:{value:new $},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new de},uSd:{value:null},uSdM:{value:new de}},Jx=["haru","mio","tou"];function jx(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,h=i.attributes.glow.array,d=f=>(f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)),m=(f,g,v,x)=>d(1-Math.abs(f-g)/(f<g?v:x)),l=t.joints;for(let f=0;f<e;f++){if(c[f]||h[f]>50)continue;let g=t.lo[1]+s[f*3+1]/65535*(t.hi[1]-t.lo[1]),v=r[f*3+2]/127;["left","right"].forEach((x,_)=>{let w=Ti.indexOf(x+"UpperLeg"),S=w+1,A=0;for(let E=0;E<4;E++)(a[f*4+E]===w||a[f*4+E]===S)&&(A+=o[f*4+E]/255);if(A<.3)return;let R=t.lo[0]+s[f*3]/65535*(t.hi[0]-t.lo[0]),y=t.lo[2]+s[f*3+2]/65535*(t.hi[2]-t.lo[2]);n[f*4+3]=Math.round(Jx.includes(t.id)?0:md(R,g,y)*127);let u=l[x+"UpperLeg"][1],p=l[x+"LowerLeg"][1],T=l[x+"Foot"][1];[E=>m((u-E)/(u-p),.52,.42,.4)*d(v*.9+.45),E=>m((u-E)/(u-p),.6,.28,.34)*d(-v*.9+.35),E=>m((p-E)/(p-T),.27,.22,.42)*d(-v*.8+.5)].forEach((E,I)=>{let b=E(g)*A;b>n[f*4+1]/127&&(n[f*4]=_*4+I,n[f*4+1]=Math.round(Math.min(1,b)*127),n[f*4+2]=Math.round(Math.max(-1,Math.min(1,(E(g+.01)-E(g-.01))/.02*A/20))*127))})})}return n}function Qx(i,t){let e=t.n,n=new Int8Array(e*2),s=y=>i.attributes[y].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),h=s("shade"),d=s("sway"),m=s("glow"),l=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),f=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!f)return n;let g=(y,u)=>t.lo[u]+r[y*3+u]/65535*(t.hi[u]-t.lo[u]),v=y=>h[y*3]<<16|h[y*3+1]<<8|h[y*3+2],x=new Uint8Array(e),_=new Map;for(let y=0;y<e;y++){let u=0;for(let I=1;I<4;I++)c[y*4+I]>c[y*4+u]&&(u=I);let p=x[y]=o[y*4+u],T=g(y,1);if(d[y]||m[y]||h[y*3]>250&&h[y*3+1]<216)continue;let M=v(y),E=_.get(M)||{chest:0,y1:0,y0:9,shin:0,x1:0};_.set(M,E),p===3&&E.chest++,E.y1=Math.max(E.y1,T),T>.3&&T<.5&&E.shin++,T>.3&&(E.y0=Math.min(E.y0,T)),p>5&&p<9&&(E.x1=Math.max(E.x1,Math.abs(g(y,0))))}let w=[..._.entries()].sort((y,u)=>u[1].chest-y[1].chest)[0];if(!w)return n;let S=w[1],A=y=>y>5&&y<9||y>13&&y<17,R=y=>y===10||y===11||y===18||y===19;for(let y=0;y<e;y++){let u=_.get(v(y)),p=x[y];if(!u||d[y]||m[y])continue;let T=g(y,0),M=g(y,1),E=a[y*3+2]/127,I=v(y)===w[0],b=0,C=0;if(A(p)){let N=Math.max(0,Math.min(1,(Math.abs(T)-.17)/(S.x1-.17)));b=(S.x1>.42?Math.sin(Math.PI*N):N)*f.top,C=T>0?1:-1}else if(I&&p<4)b=(.3+.7*l((1.15-M)/.32))*l((1.34-M)/.1)*(1-l(E*2)*l((M-.95)/.08))*f.top;else if(u.y1>.8&&(!I||S.shin>9)&&(R(p)||p===0)&&M>.03){let N=u.shin>9?.1:u.y0;b=(u.shin>9?.55:.25+.75*l((.8-M)/Math.max(.05,.8-N)))*l((.74-M)/.14)*l((M-.08)/.1)*f.leg,C=.5}n[y*2]=Math.round(Math.min(1,b)*127),n[y*2+1]=Math.round(C*127)}return n}var kc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function yd(i,t){let e={},n=null;async function s(c,h,d){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let l=new Uint8Array(await m.arrayBuffer());l[0]===31&&l[1]===139&&(l=new Uint8Array(await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let f=new DataView(l.buffer),g=f.getUint32(0,!0),v=JSON.parse(new TextDecoder().decode(l.subarray(4,4+g))),x=4+g;for(let _ of v){let w=l.slice(x+_.at,x+_.at+_.bin).buffer,S=0,A=(b,C)=>{let N=new b(w,S,C);return S+=N.byteLength,N},R=new We,y=_.n,u=(b,C,N,O)=>R.setAttribute(b,new Oe(C,N,O)),p=A(Uint16Array,_.ni);R.setIndex(new Oe(p,1)),u("position",A(Uint16Array,y*3),3,!0),u("uv",A(Uint16Array,y*2),2,!0),u("normal",A(Int8Array,y*3),3,!0);let T=A(Int8Array,y*12);["mb","ma","mh","ms"].forEach((b,C)=>{let N=new Int8Array(y*3);for(let O=0;O<y;O++)for(let D=0;D<3;D++)N[O*3+D]=T[O*12+C*3+D];u(b,N,3,!0)}),u("sway",A(Uint8Array,y),1,!0),u("shade",A(Uint8Array,y*3),3,!0),u("line",A(Uint8Array,y*3),3,!0),u("glow",A(Uint8Array,y),1,!0),u("si",A(Uint8Array,y*4),4,!1),u("sw",A(Uint8Array,y*4),4,!0),R.setAttribute("mu",new Oe(jx(R,_),4,!0)),R.setAttribute("fl",new Oe(Qx(R,_),2,!0));let M=gd(_,R,Oe),E=await createImageBitmap(new Blob([l.slice(x+_.at+_.bin,x+_.at+_.bin+_.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),I=new $e(E);I.flipY=!1,I.colorSpace=In,I.anisotropy=4,I.generateMipmaps=!0,I.minFilter=ni,I.needsUpdate=!0,e[h||_.id]={h:_,g:R,t:I,face:M},n=n||qx(_.joints),d&&d(Object.keys(e).length/v.length)}return v}let r=await s(i,"",t),a=Vc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,h,d){let m=Object.assign({},c.U,{uK:{value:h},uLn:{value:d}});return new Be({uniforms:m,vertexShader:a,fragmentShader:o,side:d?Le:ze})},has:c=>!!e[c],add:(c,h)=>s(c,h),drop(c){let h=e[c];h&&(h.g.dispose(),h.t.dispose(),delete e[c])},make(c){let{h,g:d,t:m,face:l}=e[c],f=h.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(f,Ti,wi,h.joints,h.h):null,v=Array.from({length:jo*3},()=>new se),x=new Float32Array(jo*12),_=Array.from({length:4},()=>new se(0,0,0,.112)),w=[new se,new se],S=(O,D)=>{let B=Ti.indexOf(O)*12,k=h.joints[O],G=x,nt=W=>G[B+W*4]*k[0]+G[B+W*4+1]*k[1]+G[B+W*4+2]*k[2]+G[B+W*4+3];D.x=nt(0),D.y=nt(1),D.z=nt(2)},A=Object.assign({map:{value:m},uB:{value:v},uLo:{value:new $(...h.lo)},uSz:{value:new $(...h.hi.map((O,D)=>O-h.lo[D]))},uSw:{value:new $},uAt:{value:new $},uGr:{value:0},uWf:{value:0},uLm:{value:new $},uMo:{value:new se},uSm:{value:new $},uCm:{value:new $},uCt:{value:new $},uMu:{value:Array.from({length:8},()=>new se(0,0,0,0))},uTeam:{value:new $(1,1,1)},uFlu:{value:new se(...kc[f]||kc.rina)},uFlk:{value:0},uH:{value:h.h},uBr:{value:new se},uSoft:{value:h.soft||0},uMir:{value:new $},uLg:{value:_},uFw:{value:new se(0,1,0,0)},uFa:{value:new $},uTo:{value:w}},Kx),R=O=>new Be(Object.assign({uniforms:A},O)),y=new He,u=new We;for(let O in d.attributes)u.setAttribute(O,d.attributes[O]);u.setIndex(d.index),u.setDrawRange(0,h.nl);let p=new Ie(d,R({vertexShader:xd,fragmentShader:_d,side:ze})),T=new Ie(u,R({vertexShader:Zx,fragmentShader:$x,side:Le}));for(let O of[p,T])O.frustumCulled=!1,y.add(O);p.renderOrder=1,T.renderOrder=2;let M=new Ie(d,R({vertexShader:xd,fragmentShader:_d,side:ze,defines:{MIR:1},depthWrite:!1,depthFunc:fs,blending:Ha,blendSrc:Ya,blendDst:qa,blendSrcAlpha:Wa,blendDstAlpha:Xa}));M.frustumCulled=!1,M.renderOrder=.5,M.visible=!1,y.add(M);let E=new $,I=new $,b=new $,C=null,N=0;return{id:f,G:y,body:p,mir:M,face:l,h:h.h*(g?globalThis.LightPeople.legs(f,h.joints,h.h):1),bare:h.bare||0,tris:(h.ni+h.nl)/3,line:T,U:A,bone:(O,D)=>{let B=Ti.indexOf(O)*12,k=h.joints[O],G=x,nt=W=>(G[B+W*4]*k[0]+G[B+W*4+1]*k[1]+G[B+W*4+2]*k[2]+G[B+W*4+3])*h.h;return(D||new $).set(nt(0),nt(1),nt(2)).add(A.uAt.value)},set(O,D,B){let k=B.weight;{let z=kc[f];if(z){let K=Math.min(1,.45*(B.ef||0)+.7*(B.tire||0))*z[4];A.uFlk.value+=(K-A.uFlk.value)*Math.min(1,(B.dt||0)/z[5])}}n(O,{open:!1,br:(B.br||0)-.3+(k&&k.br||0)},x),g&&g(x);for(let z=0;z<jo*3;z++)v[z].fromArray(x,z*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((z,K)=>S(z,_[K])),S("spine",w[0]),S("upperChest",w[1]),A.uAt.value.set(D[0],D[1],D[2]);{let z=B.bb||0,K=B.ex||0;A.uBr.value.set(.009*z,.02*z,.0042*z-.003*K,.0035*z)}if(l?(A.uMo.value.set(1,0,0,0),B.near===!1?l.skip=1:(l.drive({ef:B.ef||0,tire:B.tire||0,mouth:B.mouth,joy:B.smile,grit:B.grit||0,wow:B.wow||0,blink:B.lid===void 0?B.blink:B.lid},l.skip?0:Math.min(.05,B.dt||0)),l.skip=0)):A.uMo.value.set((B.blink||0)*h.mo,(B.mouth||0)*h.mo,(B.smile||0)*h.mo,(B.fight||0)*h.mo),k){A.uSm.value.fromArray(k.hair.out[0]),A.uSw.value.fromArray(k.hair.out[1]),A.uCm.value.fromArray(k.cloth.out[0]),A.uCt.value.fromArray(k.cloth.out[1]),k.mu.forEach((z,K)=>A.uMu.value[K].fromArray(z)),A.uFw.value.fromArray(k.flow),A.uFa.value.fromArray(k.flap);return}let G=Math.min(.05,B.dt||0),nt=O.pel[1];if(C!=null&&G){let z=(nt-C)/G;b.set(0,-(z-N)*.012,0),N+=(z-N)*Math.min(1,G*20)}else b.set(0,0,0);C=nt,b.y=Math.max(-.12,Math.min(.12,b.y-N*.05));let W=B.wind||[0,0,0];b.x+=W[0],b.y+=W[1],b.z+=W[2],I.addScaledVector(b.sub(E).multiplyScalar(130).addScaledVector(I,-12),G),E.addScaledVector(I,G),E.length()>.6&&E.setLength(.6),A.uSw.value.copy(E),A.uSm.value.copy(E).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(E.x,E.z),A.uSw.value.y-=.12*Math.hypot(E.x,E.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var Ai=Math.PI/180,t_=.39,e_=.395,R1=Math.PI*2,bd=(i,t,e)=>Math.max(t,Math.min(e,i)),Ae=(i,t,e)=>i+(t-i)*e,Sr=i=>(i=bd(i,0,1),i*i*(3-2*i)),Ee=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},vd=(i,t)=>i.map((e,n)=>e-t[n]),n_=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function Md(i,t,e,n,s){let r=vd(t,i),a=bd(Math.hypot(...r),Math.abs(e-n)+.02,(e+n)*.998),o=Ee(r),c=n_(s,o),h=Ee(s.map((g,v)=>g-o[v]*c)),d=(e*e+a*a-n*n)/(2*e*a),m=Math.sqrt(Math.max(0,1-d*d)),l=o.map((g,v)=>g*d+h[v]*m),f=i.map((g,v)=>g+l[v]*e);return[l,Ee(vd(i.map((g,v)=>g+o[v]*a),f))]}var Is=i=>[0,Math.cos(i*Ai),Math.sin(i*Ai)],De={seat:.93,bb:[0,.265,.13],crank:.165,bar:[.2,.96,.53],wheel:.325,axle:.5};function wd(i,t,e,n){let s=Sr(t)*.09+e*.13,r=Math.sin(i)*.035*t,a=30+12*t-6*e,o=38+14*t-8*e,c=Math.sin(n*2.4)*.8,h=De.seat+s,d=s*.9,m={w:-1,hy:0,amp:1,roll:0,pt:Math.sin(i)*.05,tw:-Math.sin(i)*.06,pdrop:Math.cos(i)*.03,sp:Ee([r,...Is(a).slice(1)]),ch:Ee([r*.6,...Is(o+c).slice(1)]),hd:Is(8+8*t),br:.2,lo:-h,px:d},l=[r*1.5,0,0],f=l.map((g,v)=>g+m.sp[v]*.15+m.ch[v]*.225);for(let[g,v,x]of[["L",1,0],["R",-1,Math.PI]]){let _=e>.5?v>0?.25:Math.PI+.25:i+x,w=[.085*v,De.bb[1]+Math.cos(_)*De.crank-h,De.bb[2]+Math.sin(_)*De.crank-d],S=(14-16*Math.cos(_-.6))*Ai,A=[.05*v,-Math.sin(S),Math.cos(S)],R=[w[0],w[1]+.085*Math.cos(S)+.075*Math.sin(S)+.012,w[2]-.085*Math.cos(S)+.075*Math.sin(S)],y=[.078*v,-.03*m.sp[1],-.03*m.sp[2]],[u,p]=Md(y,R,t_,e_,[.12*v,.4,1]);m["t"+g]=u,m["s"+g]=p,m["d"+g]=Ee(A),m["e"+g]=Ee(A),m["p"+g]=0,m["y"+g]=0;let T=[f[0]+.15*v,f[1]-.034*m.ch[1],f[2]-.034*m.ch[2]],M=[De.bar[0]*v,De.bar[1]+.035-h,De.bar[2]-d-.02],[E,I]=Md(T,M,.25,.285,[.55*v,-.7,-.3]);m["a"+g]=E,m["f"+g]=I,m["g"+g]=.01}return m}var Qo=[[0,[.18,.96,.18],[.02,.99,.1]],[.3,[.2,.95,.2],[.04,.99,.12]],[.46,[.86,.42,.28],[.72,.5,.46]],[.62,[.8,-.45,.4],[.1,-.5,.86]],[.76,[.36,-.72,.6],[-.35,.55,.76]],[.9,[.24,.35,.9],[-.16,.95,.28]],[1,[.18,.96,.18],[.02,.99,.1]]],Sd=[[.62,-.7,.35],[.36,-.1,.92]];function Td(i,t,e,n){let s=(i%1+1)%1,r=t*Ai,a=n*Ae(3.2,11,e),o=[0,Math.cos(r),Math.sin(r)],c=[0,-Math.sin(r),Math.cos(r)],h=(w,S)=>[w[0]*S,o[1]*w[1]+c[1]*w[2],o[2]*w[1]+c[2]*w[2]],d=Math.sin(a)*.03,m=-.1*e-.12*Sr(1-Math.abs(s-.62)/.2)*e,l={w:-1,hy:0,amp:1,roll:0,pt:d,tw:-d,pdrop:0,sp:Ee(h([0,1,-.05+m*.3],1)),ch:Ee(h([0,1,m],1)),hd:Ee(h([0,1,-.55*Sr(r/1.2)],1)),br:.3*Math.sin(n*1.3),lo:-.9},f=0;for(;f<Qo.length-2&&Qo[f+1][0]<=s;)f++;let g=Qo[f],v=Qo[f+1],x=Sr((s-g[0])/(v[0]-g[0])),_=Math.sin(n*2.1)*.22;for(let[w,S]of[["L",1],["R",-1]]){let A=I=>g[I].map((b,C)=>Ae(b,v[I][C],x)),R=A(1).map((I,b)=>Ae(Sd[0][b]+(b===0?_*.3:b===2?_:0),I,e)),y=A(2).map((I,b)=>Ae(Sd[1][b]+(b===0?-_:0),I,e));l["a"+w]=Ee(h(Ee(R),S)),l["f"+w]=Ee(h(Ee(y),S)),l["g"+w]=0;let u=Math.sin(a+(S>0?0:Math.PI)),p=(Ae(16,11,e)*u+5)*Ai,T=(Ae(26,14,e)+Ae(16,13,e)*Math.sin(a+(S>0?0:Math.PI)-1.1))*Ai,M=I=>h([.04*S,-Math.cos(I),Math.sin(I)],1);l["t"+w]=Ee(M(p)),l["s"+w]=Ee(M(p-T));let E=Ee(M(p-T+Ae(.7,.28,e)));l["d"+w]=E,l["e"+w]=E,l["p"+w]=0,l["y"+w]=0}return l}function Ad(i,t){let e=Sr((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Is(Ae(3,9,e)),ch:Is(Ae(1,7,e)),hd:Is(Ae(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Ai),Math.sin(o*Ai)],r={L:[Ae(24,74,e),Ae(30,86,e)],R:[Ae(6,-24,e),Ae(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,h]=r[a],d=s(o,c-h+72-20*e);n["t"+a]=Ee(s(o,c)),n["s"+a]=Ee(s(o,c-h)),n["d"+a]=n["e"+a]=Ee(d),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Ee([o*Ae(.85,.42,e),Ae(.12,-.75,e)+m,o>0?Ae(0,-.5,e):Ae(.1,.6,e)]),n["f"+a]=Ee([o*Ae(.7,.05,e),Ae(.3,-.05,e),Ae(.35,.9,e)]),n["g"+a]=0}return n}var i_=window.LightJoints,Gc=window.LightGait,br=window.LightStride,s_=window.LightStand,tl=1.06,Xc=(i,t,e)=>Math.max(t,Math.min(e,i)),el=(i,t,e)=>i+(t-i)*e,Hc=i=>(i=Xc(i,0,1),i*i*(3-2*i)),Wc=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?el(r,a,e):a.map((o,c)=>el(r[c],o,e))}return n};async function Ed(i){window.LightPeople||(window.LightPeople={get:()=>({top:.9,leg:.9,topW:.8,legW:.8}),shaper:()=>null,legs:()=>1});let t=await yd(i);return{ids:t.ids,make:e=>r_(t,e)}}function r_(i,t){let e=i.make(t),n=new He,s={uInk:{value:new Jt},uBg:{value:new Jt},uTint:{value:1},uW:{value:1.1}},r=e.body.geometry.toNonIndexed(),a=r.attributes.position.count,o=new Uint8Array(a*3);for(let z=0;z<a;z++)o[z*3+z%3]=255;r.setAttribute("bc",new Oe(o,3,!0));let c=e.body.material,h=new Be({uniforms:Object.assign({},c.uniforms,s),side:ze,vertexShader:"attribute vec3 bc;varying vec3 vB;varying float vSash,vEye;"+c.vertexShader.replace(/void main\(\)\{/,"void main(){vB=bc;vSash=step(.2,glow)*step(glow,.3);{vec3 q=uLo+position*uSz;vEye=step(sway,.01)*step(.055,q.z)*step(1.41,q.y)*step(q.y,1.476)*step(abs(q.x),.08);}"),fragmentShader:`uniform sampler2D map;uniform vec3 uInk,uBg;uniform float uTint,uW;varying vec3 vB,vS;varying vec2 vU;varying float vSash,vEye;
      void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=1.-min(e.x,min(e.y,e.z));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045)){gl_FragColor=vec4(t.rgb,1.);return;}float v=max(t.r,max(t.g,t.b));vec3 c=mix(uInk,t.rgb/max(v,.25),uTint*.75);c=mix(c,uInk,.18);gl_FragColor=vec4(mix(mix(uBg,t.rgb,.16),c,l),1.);}`}),d=new Ie(r,h);d.frustumCulled=!1,n.add(d);let m=[],l=tl,f=De.bb,g=De.wheel,v=De.axle,x=De.bar,_=(z,K,Z)=>{for(let Y of Z?[Z,-Z]:[0])m.push([z[0]+Y,z[1],z[2]],[K[0]+Y,K[1],K[2]])},w=[0,De.seat-.1,-.03],S=[0,.8,.42],A=[0,g,v],R=[0,g,f[2]-.44];_(w,f,.012),_(w,S,.012),_(S,f,.014),_(w,R,.03),_(f,R,.03),_(S,A,.035),_([0,.8,.42],[0,.96,.4],.01),_([-.2,.96,.4],[.2,.96,.4]),_([.2,.96,.4],[.2,.96,x[2]]),_([-.2,.96,.4],[-.2,.96,x[2]]),_([0,w[1],-.03],[0,w[1]+.05,-.04]);{let z=w[1]+.055,K=[[0,z,.12],[.07,z,-.1],[-.07,z,-.1]];K.forEach((Z,Y)=>_(Z,K[(Y+1)%3]))}let y=(z,K,Z)=>{let Y=[];for(let J of[Z,-Z])for(let lt=0;lt<28;lt++){let ot=lt/28*6.2832,ut=(lt+1)/28*6.2832;Y.push([J,Math.cos(ot)*z,Math.sin(ot)*z],[J,Math.cos(ut)*z,Math.sin(ut)*z])}for(let J=0;J<K;J++){let lt=J/K*6.2832;Y.push([0,0,0],[0,Math.cos(lt)*z,Math.sin(lt)*z])}return Y},u=new He,p=new xs({color:16777215}),T=z=>new js(new We().setFromPoints(z.map(K=>new $(...K))),p),M=[A,R].map(z=>{let K=T(y(g,10,.014));return K.position.set(...z),u.add(K),K}),E=T([].concat(y(.085,5,.008),[[.03,0,0],[.03,De.crank,0],[.03,De.crank,0],[.13,De.crank,0],[-.03,0,0],[-.03,-De.crank,0],[-.03,-De.crank,0],[-.13,-De.crank,0]]));E.position.set(...f),u.add(T(m),E),u.scale.setScalar(l);let I=new He;I.add(u),I.visible=!1,n.add(I);let b=Gc.create({},tl),C=br.create({},tl);br.stand(C,0),br.go(C);let N=0,O=2,D=0,B=0,k=0,G=0,nt=40,W="",U=0,H=(z,K,Z)=>i_.joints({q:z,yaw:K,lo:z.lo,bank:Z||0},[0,0,0]);return{root:n,look:s,bikeMat:p,body:d,get hit(){return W},get stroke(){return B},head:()=>e.bone("head"),set(z,K,Z){let Y;W="";let J=z.yaw;N+=((z.air?1:0)-N)*(1-Math.exp(-Z/.07)),(O-=Z)<-.14&&(O=2+Math.random()*3);let lt=[0,0,0];I.visible=z.mode==="bike";let ot=Math.sin(J),ut=Math.cos(J);if(z.mode==="bike")D+=(z.air||z.v<.3||z.coast?0:z.v/3.4)*Z*2.1,k+=((z.dash?1:0)-k)*(1-Math.exp(-Z/.25)),Y=H(wd(D,k,Hc(N),K),J,z.bank),lt=[-ot*z.v*.035,.012*z.v,-ut*z.v*.035],U+=z.v*Z/(g*l),M[0].rotation.x=M[1].rotation.x=U,E.rotation.x=D,I.position.set(z.x,z.y,z.z),I.rotation.set(0,J,0),u.rotation.set(-(z.tilt||0),0,z.bank||0,"ZXY");else if(z.mode==="swim"){let ft=Xc(z.v/2.4,0,1);G+=(ft-G)*(1-Math.exp(-Z/.35)),B+=Z*(z.dash?1.15:el(.25,.62,ft));let pt=el(18,86,G)-(z.pitch||0)*57.3*G;nt+=(pt-nt)*(1-Math.exp(-Z/.22)),Y=H(Td(B,nt,G,K),J,z.bank);let Ut=Math.sin(K*1.7)*.05;lt=[-ot*z.v*.05+ut*Ut,.07*(1-G)-(z.vy||0)*.05,-ut*z.v*.05-ot*Ut]}else{let ft=z.v,pt=Hc((ft-1.9)/.9);if(Gc.step(b,Math.min(ft,2.4),Z,z.slope||0),C.slope=z.slope||0,br.step(C,{v:Math.max(ft,2.2),a:z.acc||0},Z),!z.air&&ft>.4&&(W=ft>2.2?C.hit:b.hit),Y=pt<1?H(Gc.pose(b,Math.sin(K*1.7)*.4),J):null,pt>0){let Ht=H(br.pose(C,{}),J,z.bank);Y=Y?Wc(Y,Ht,pt):Ht}let Ut=Xc(1-ft/.5,0,1);Ut>0&&(Y=Wc(Y,s_.joints(t==="asa"?"rina":t,J,Math.sin(K*1.7)),Ut)),N>.01&&(Y=Wc(Y,H(Ad(z.vy||0,K),J),Hc(N))),lt=[-ot*ft*.05,.012*ft,-ut*ft*.05]}let mt=z.mode==="swim"?z.y-.9*tl:z.mode==="bike"?z.y+Math.sin(z.tilt||0)*0:z.y;e.set(Y,[z.x,mt,z.z],{dt:Z,wind:lt,blink:O<0?1:0,lid:O<0?1:0,smile:z.joy?.7:.15,mouth:0,ef:0})}}}var Ei=(i,t,e)=>Math.max(t,Math.min(e,i));function Ps(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,o=Math.round((n-t)/s)+1,c=new Float32Array(a*o);for(let m=0;m<o;m++)for(let l=0;l<a;l++)c[m*a+l]=r(i+l*s,t+m*s);let h=(m,l)=>{let f=Ei((m-i)/s,0,a-1.001),g=Ei((l-t)/s,0,o-1.001),v=f|0,x=g|0,_=f-v,w=g-x,S=x*a+v,A=c[S],R=c[S+1],y=c[S+a],u=c[S+a+1];return _+w<1?A+(R-A)*_+(y-A)*w:u+(y-u)*(1-_)+(R-u)*(1-w)},d={x0:i,z0:t,step:s,nx:a,nz:o,h:c,at:h};return h.field=d,d}function Ls(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(a,o,c,h)=>{let d=t.seen=(t.seen||0)+1;for(let m=Math.floor((a-c)/8);m<=Math.floor((a+c)/8);m++)for(let l=Math.floor((o-c)/8);l<=Math.floor((o+c)/8);l++)for(let f of t.grid.get(m+","+l)||[])f.seen!==d&&(f.seen=d,h(f))};t.solid=a=>{a.c=Math.cos(a.yaw||0),a.s=Math.sin(a.yaw||0);let o=a.r||Math.hypot(a.hx,a.hz);for(let c=Math.floor((a.x-o)/8);c<=Math.floor((a.x+o)/8);c++)for(let h=Math.floor((a.z-o)/8);h<=Math.floor((a.z+o)/8);h++){let d=c+","+h;t.grid.has(d)||t.grid.set(d,[]),t.grid.get(d).push(a)}return t.solids.push(a),a};let n=(a,o,c)=>{let h=o-a.x,d=c-a.z;return[h*a.c-d*a.s,h*a.s+d*a.c]},s=(a,o,c)=>[a.x+o*a.c+c*a.s,a.z-o*a.s+c*a.c],r=(a,o)=>a.y1+(a.slope?a.slope*Ei((o+a.hz)/(2*a.hz),0,1):0);return t.floor=(a,o,c,h)=>{let d=t.at(a,o),m=null;return e(a,o,.1,l=>{let f;if(l.r){if(Math.hypot(a-l.x,o-l.z)>l.r)return;f=l.y1}else{let[g,v]=n(l,a,o);if(Math.abs(g)>l.hx||Math.abs(v)>l.hz)return;f=r(l,v)}f>d&&f<=c+(h??.42)&&(d=f,m=l)}),t.on=m,d},t.push=(a,o,c,h)=>{let d=null,m=a.y+(h??.42),l=a.y+c;for(let f=0;f<2;f++)e(a.x,a.z,o+.1,g=>{if(g.r){if(g.y1<=m||g.y0>=l)return;let p=a.x-g.x,T=a.z-g.z,M=Math.hypot(p,T)||1e-4,E=g.r+o-M;E>0&&(a.x+=p/M*E,a.z+=T/M*E,d=[p/M,T/M]);return}let[v,x]=n(g,a.x,a.z);if(r(g,x)<=m||g.y0>=l)return;let _=Ei(v,-g.hx,g.hx),w=Ei(x,-g.hz,g.hz),S=v-_,A=x-w,R=Math.hypot(S,A);if(R>=o)return;if(R<1e-5){let p=g.hx-Math.abs(v),T=g.hz-Math.abs(x);p<T?(S=Math.sign(v)||1,A=0,R=-p):(S=0,A=Math.sign(x)||1,R=-T)}else S/=R,A/=R;let[y,u]=s(g,v+S*(o-R),x+A*(o-R));a.x=y,a.z=u,d=[S*g.c+A*g.s,-S*g.s+A*g.c]});return d},t.clear=(a,o)=>{for(let h=2;h<=18;h++){let d=h/18,m=a[0]+(o[0]-a[0])*d,l=a[1]+(o[1]-a[1])*d,f=a[2]+(o[2]-a[2])*d,g=l<t.at(m,f)+.2;if(g||e(m,f,.25,v=>{if(!(v.thin||g)&&!(l<v.y0||l>v.y1+Math.max(0,v.slope||0)))if(v.r)Math.hypot(m-v.x,f-v.z)<v.r+.2&&(g=!0);else{let[x,_]=n(v,m,f);Math.abs(x)<v.hx+.2&&Math.abs(_)<v.hz+.2&&(g=!0)}}),g)return Math.max(.12,(h-1.4)/18)}return 1},t.box=(a,o,c,h,d,m,l,f)=>{let g=(l||0)/2,v=Object.assign({hx:h,hy:d,hz:m,c:[a,o+d,c],rot:[0,Math.sin(g),0,Math.cos(g)],fric:.5,bounce:.1,R:Math.hypot(h,d,m)},f);return v.mass==null&&(v.mass=v.cone?3.2*h*h*d/.0144:h*d*m*8*24),v.home={c:v.c.slice(),rot:v.rot.slice()},t.props.push(v),v},t.ball=(a,o,c,h,d)=>{let m=Object.assign({r:h,c:[a,o+h,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:h},d);return m.mass==null&&(m.mass=4*Math.PI*h*h*1.2),m.home={c:m.c.slice(),rot:m.rot.slice()},t.props.push(m),m},t.movers=[],t.mover=a=>(t.movers.push(a),a),t.basis=a=>{let[o,c,h,d]=a.rot;return[[1-2*(c*c+h*h),2*(o*c+h*d),2*(o*h-c*d)],[2*(o*c-h*d),1-2*(o*o+h*h),2*(c*h+o*d)],[2*(o*h+c*d),2*(c*h-o*d),1-2*(o*o+c*c)],a.c]},t}function wr(i,t){let e=i.length,n=i[0].length,s=[],r=(d,m,l,f,g)=>.5*(2*m+(l-d)*g+(2*d-5*m+4*l-f)*g*g+(3*m-d-3*l+f)*g*g*g),a=d=>t?i[(d+e)%e]:i[Ei(d,0,e-1)],o=0;for(let d=0;d<(t?e:e-1);d++)for(let m=0;m<16;m++){let l=[];for(let f=0;f<n;f++)l.push(r(a(d-1)[f],a(d)[f],a(d+1)[f],a(d+2)[f],m/16));s.push(l)}return s.push(a(t?0:e-1).slice()),s.forEach((d,m)=>{m&&(o+=Math.hypot(d[0]-s[m-1][0],d[1]-s[m-1][1])),d.s=o}),{S:s,L:o,at:d=>{d=Ei(d,0,o);let m=0,l=s.length-1;for(;l-m>1;){let v=m+l>>1;s[v].s<=d?m=v:l=v}let f=(d-s[m].s)/(s[l].s-s[m].s||1),g=s[m].map((v,x)=>v+(s[l][x]-v)*f);return g.yaw=Math.atan2(s[l][0]-s[m][0],s[l][1]-s[m][1]),g},near:(d,m)=>{let l=1e9,f=0,g=null;for(let v=1;v<s.length;v++){let x=s[v-1],_=s[v],w=_[0]-x[0],S=_[1]-x[1],A=w*w+S*S||1,R=Ei(((d-x[0])*w+(m-x[1])*S)/A,0,1),y=(d-x[0]-w*R)**2+(m-x[1]-S*R)**2;y<l&&(l=y,f=x.s+(_.s-x.s)*R,g=x.map((u,p)=>u+(_[p]-u)*R))}return{d:Math.sqrt(l),s:f,p:g}}}}var a_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#5d8f8a",hero:"#ffe9d2",fog:.0135,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#c3b9bf",road:"#8f86a0",lamp:"#ff8a2a",warm:"#e8622c",sea:"#4f97c8",leaf:"#5a9a6c",hero:"#3a3550",fog:.0095,day:1}},o_=[[0,0,17],[0,42,15.6],[16,82,12.4],[48,100,9.4],[84,106,7.6],[106,134,5.6],[100,172,3.8],[72,200,2.4],[60,232,1.5],[60,262,1.4],[60,304,1.4]];function qc(i){let t=wr(o_),e=Object.fromEntries(Object.entries(a_[i?"dawn":"night"]).map(([u,p])=>[u,typeof p=="string"?Es(p):p])),n=Rs(11),s=new yn,r=t.L,a=238,o=(u,p)=>Math.sin(u*.07+1.3)*Math.cos(p*.055)*1.6+Math.sin(u*.023-p*.031)*2.2,c=r-66,h=Ps(-80,-56,190,340,2,(u,p)=>{let T=t.near(u,p),M=Math.min(1,Math.max(0,(T.d-6.2)/16)),E=M*M*(3-2*M),I=t.at(T.s),b=(u-T.p[0])*Math.cos(I.yaw)-(p-T.p[1])*Math.sin(I.yaw),C=T.p[2]+b*.09+o(u,p)*E,N=T.p[2]+(Math.max(.6,C)-T.p[2])*E-.02;if(p<a-14)return N;let O=Math.min(1,(p-a+14)/20);return N+(-1-N)*O*O*(3-2*O)}),d=Ls({g:9.8,drag:.02,at:h.at}),m=[],l=u=>u<r*.32?1:u<r*.62?2:3,f=(u,p,T)=>{let M=t.at(u);return{x:M[0]+Math.cos(M.yaw)*p*T,z:M[1]-Math.sin(M.yaw)*p*T,y:M[2],yaw:M.yaw}},g=[{s:82,k:1,d:15},{s:196,k:-1,d:13.5}],v=(u,p,T)=>g.some(M=>M.k===p&&Math.abs(M.s-u)<T);s.land(h,2,(u,p,T)=>T<-.4||t.near(u,p).d<5?null:e.dim);for(let T=0;T<34;T++)for(let M=0;M<22;M++){let E=-120+T*9,I=a-6+M*9,b=[[E,0,I],[E+9,0,I],[E+9,0,I+9],[E,0,I+9]];s.line(b[0],b[1],e.sea,7,.8),(T+M)%2&&s.line(b[0],b[3],e.sea,7,.6)}let x=(u,p,T,M,E,I,b)=>{for(let C=p;C<T;C+=M){if(I&&Math.round(C/M)%2)continue;let N=f(C,u,1),O=f(Math.min(T,C+M),u,1);s.line([N.x,d.at(N.x,N.z)+.05,N.z],[O.x,d.at(O.x,O.z)+.05,O.z],E,0,b)}};x(-3,0,c,3,e.road,0,1.3),x(3,0,c,3,e.road,0,1.3),x(0,0,c,2.4,e.road,1,1.1),x(-4.6,0,c,3,e.dim),x(4.6,0,c,3,e.dim);for(let u of[58,150,262])for(let p=-2;p<=2;p++){let T=[[-1.5,0],[1.5,0],[1.5,1],[-1.5,1]].map(([M,E])=>{let I=f(u+M,p*1.15+E*.55,1);return[I.x,d.at(I.x,I.z)+.05,I.z]});s.poly(T,e.road,!0)}let _=(u,p,T,M,E,I,b)=>{for(let[C,N,O]of[[(D,B)=>u(D,B,M/2+.03),p,0],[(D,B)=>u(D,B,-M/2-.03),p,0],[(D,B)=>u(p/2+.03,B,D),M,1],[(D,B)=>u(-p/2-.03,B,D),M,1]]){let D=Math.max(1,Math.round(E*N/p));for(let B=0;B<I;B++)for(let k=0;k<D;k++){if(n()<.18)continue;let G=-N/2+(k+.5)*N/D,nt=1.1+B*2.7,W=.48,U=1.05;s.poly([C(G-W,nt),C(G+W,nt),C(G+W,nt+U),C(G-W,nt+U)],e.lamp,!0,n()<.8?b:0,1.1),n()<.5&&s.line(C(G,nt),C(G,nt+U),e.lamp,b)}}};function w(u,p,T,M,E){let I=f(u,5.6+M/2+n()*1.4,p),b=Math.min(...[[0,0],[T/2,M/2],[-T/2,M/2],[T/2,-M/2],[-T/2,-M/2]].map(([nt,W])=>d.at(I.x+nt*Math.cos(I.yaw)+W*Math.sin(I.yaw),I.z-nt*Math.sin(I.yaw)+W*Math.cos(I.yaw))))-.2,C=I.yaw-p*Math.PI/2,N=l(u),O=E===2?3+(n()*2|0):2,D=O*2.7+.5+Math.max(0,t.at(u)[2]-b-.4),B=Math.max(0,t.at(u)[2]-b),k=s.box(I.x,b,I.z,T,D,M,C,e.ink),G=(nt,W,U)=>k(nt,W+B,U);if(d.solid({x:I.x,z:I.z,hx:T/2,hz:M/2,yaw:C,y0:b,y1:b+D}),_(G,T,D,M,Math.max(2,Math.round(T/2.6)),O,N),E===2){s.box(I.x,b+D,I.z,T+.3,.5,M+.3,C,e.ink);for(let nt=1;nt<O;nt++){let W=nt*2.7+.35;s.poly([G(-T/2,W,M/2),G(-T/2,W,M/2+.9),G(T/2,W,M/2+.9),G(T/2,W,M/2)],e.ink),s.line(G(-T/2,W+.9,M/2+.9),G(T/2,W+.9,M/2+.9),e.ink);for(let U=0;U<=8;U++)s.line(G(-T/2+U*T/8,W,M/2+.9),G(-T/2+U*T/8,W+.9,M/2+.9),e.dim)}s.tube(I.x,b+D+.5,I.z,.9,.9,1.6,10,e.dim)}else{let W=D+1.5+n(),U=[k(-T/2-.5,D,-M/2-.5),k(T/2+.5,D,-M/2-.5),k(T/2+.5,D,M/2+.5),k(-T/2-.5,D,M/2+.5),k(-T/2-.5,W,0),k(T/2+.5,W,0)];s.fc=e.ink,s.quad(U[0],U[1],U[5],U[4]).quad(U[3],U[2],U[5],U[4]).tri(U[0],U[3],U[4]).tri(U[1],U[2],U[5]),s.fc=null,s.poly([U[0],U[1],U[2],U[3]],e.ink,!0).line(U[4],U[5],e.ink,0,1.3).line(U[0],U[4],e.ink).line(U[3],U[4],e.ink).line(U[1],U[5],e.ink).line(U[2],U[5],e.ink);for(let H=1;H<7;H++){let z=H/7,K=U[3].map((Y,J)=>Y+(U[2][J]-Y)*z),Z=U[4].map((Y,J)=>Y+(U[5][J]-Y)*z);s.line(K,Z,e.dim)}}if(E===1){let nt=G(-T/2,2.6,M/2),W=G(T/2,2.6,M/2),U=G(T/2,2.1,M/2+1.2),H=G(-T/2,2.1,M/2+1.2);s.quad(nt,W,U,H).poly([nt,W,U,H],e.warm,!0,N,1.2);for(let z=1;z<9;z++)s.line(nt.map((K,Z)=>K+(W[Z]-K)*z/9),H.map((K,Z)=>K+(U[Z]-K)*z/9),e.warm,N);s.poly([G(-T*.32,2.75,M/2+.1),G(T*.32,2.75,M/2+.1),G(T*.32,3.5,M/2+.1),G(-T*.32,3.5,M/2+.1)],e.lamp,!0,N,1.4)}s.poly([G(-.45+T*.3,0,M/2+.04),G(.45+T*.3,0,M/2+.04),G(.45+T*.3,2,M/2+.04),G(-.45+T*.3,2,M/2+.04)],e.ink,!0)}for(let u of[1,-1]){let p=8;for(;p<r-100;){let T=n()<.24?1:n()<.3?2:0,M=T===2?11:7.5+n()*2.5,E=p+M/2;v(E,u,11+M/2)||w(E,u,M,T===2?8:7+n()*1.5,T),p+=M+1.6+n()*3}}let S=null;for(let u=14;u<c-6;u+=27){let p=f(u,4.1,-1),T=d.at(p.x,p.z),M=s.put(p.x,T,p.z,p.yaw);s.tube(p.x,T,p.z,.13,.1,8,6,e.ink),s.line(M(-.9,7.4,0),M(.9,7.4,0),e.ink).line(M(-.7,6.8,0),M(.7,6.8,0),e.ink),d.solid({x:p.x,z:p.z,r:.16,y0:T,y1:T+8,thin:1});let E=[-.8,0,.8].map(I=>M(I,7.45,0));S&&E.forEach((I,b)=>{let C=S[b],N=[];for(let O=0;O<=8;O++){let D=O/8;N.push([C[0]+(I[0]-C[0])*D,C[1]+(I[1]-C[1])*D-Math.sin(D*Math.PI)*.8,C[2]+(I[2]-C[2])*D])}s.poly(N,e.dim)}),S=E}for(let u=6;u<r-4;u+=19){let p=u>c,T=f(u,p?2.7:4,1),M=p?1.4:d.at(T.x,T.z),E=s.put(T.x,M,T.z,T.yaw),I=l(u);s.poly([E(0,0,0),E(0,4.4,0),E(-.5,4.9,0),E(-1.5,4.9,0)],e.ink),s.box(...E(-1.6,4.72,0),.7,.16,.3,T.yaw,e.lamp,{g:I,w:1.6});for(let b of[1.1,2.1]){let C=[];for(let N=0;N<20;N++){let O=N/20*6.283,D=E(-1.6+Math.cos(O)*b,0,Math.sin(O)*b);C.push([D[0],(p?1.4:d.at(D[0],D[2]))+.06,D[2]])}s.poly(C,e.lamp,!0,I,b<2?1.2:.8)}for(let b of[-.35,.35])s.line(E(-1.6+b,4.7,0),E(-1.6+b*5.4,.1,0),e.lamp,I,.6);d.solid({x:T.x,z:T.z,r:.1,y0:M,y1:M+5,thin:1})}for(let u=206;u<c-3;u+=3){let p=f(u,4.9,-1),T=f(u+3,4.9,-1),M=d.at(p.x,p.z),E=d.at(T.x,T.z);s.line([p.x,M+.75,p.z],[T.x,E+.75,T.z],e.ink).line([p.x,M+.5,p.z],[T.x,E+.5,T.z],e.ink).line([p.x,M,p.z],[p.x,M+.75,p.z],e.ink)}let A=(u,p,T)=>{let M=d.at(u,p);s.tube(u,M,p,.16,.1,T*.4,5,e.leaf),s.tube(u,M+T*.32,p,T*.26,T*.34,T*.24,7,e.leaf),s.tube(u,M+T*.56,p,T*.34,T*.1,T*.36,7,e.leaf,{turn:.07})};for(let u=0;u<110;u++){let p=-70+n()*240,T=-40+n()*255,M=t.near(p,T);M.d>19&&M.d<46&&A(p,T,4+n()*3)}{let u=t.at(c-4),p=u[1],T=308,M=(T-p)/2;s.box(60,1.1,(p+T)/2,6.4,.3,T-p,0,e.road),d.solid({x:60,z:(p+T)/2,hx:3.2,hz:(T-p)/2,yaw:0,y0:1,y1:1.4});for(let E=1;E<M;E++)s.line([56.8,1.41,p+E*2],[63.2,1.41,p+E*2],e.dim);for(let E=p+6;E<T;E+=8)for(let I of[57.2,62.8])s.tube(I,-3,E,.22,.22,4.1,6,e.dim);for(let E of[56.9,63.1]){s.line([E,2.3,274],[E,2.3,T],e.ink);for(let I=274;I<T;I+=4)s.line([E,1.4,I],[E,2.3,I],e.ink);d.solid({x:E,z:(274+T)/2,hx:.06,hz:(T-274)/2,yaw:0,y0:1.4,y1:2.3,thin:1})}}{let u=g[0],p=f(u.s,u.d,u.k),T=p.y,M=3,E=p.yaw-u.k*Math.PI/2;s.box(p.x,T-3,p.z,11,3+M,9,E,e.ink),d.solid({x:p.x,z:p.z,hx:5.5,hz:4.5,yaw:E,y0:T-3,y1:T+M});let I=9;for(let N=0;N<I;N++){let O=s.put(p.x,T,p.z,E),D=O(0,0,4.5+.28+(I-1-N)*.56),B=(N+1)*M/(I+1);s.box(D[0],T-1.2,D[2],3.2,1.2+B,.56,E,e.ink),d.solid({x:D[0],z:D[2],hx:1.6,hz:.28,yaw:E,y0:T-1,y1:T+B})}let b=s.put(p.x,T+M,p.z,E);for(let N of[-1.7,1.7]){let O=b(N,0,3.4);s.tube(O[0],O[1],O[2],.16,.14,3.2,6,e.warm,{g:1}),d.solid({x:O[0],z:O[2],r:.18,y0:T,y1:T+6.4,thin:1})}s.box(...b(0,3.2,3.4),4.6,.26,.34,E,e.warm,{g:1}),s.box(...b(0,2.6,3.4),3.6,.16,.24,E,e.warm,{g:1});let C=b(0,0,-1.4);m.push({x:C[0],y:T+M,z:C[2],from:[b(0,0,11.5),b(0,0,4)]});for(let[N,O]of[[-4,-2.8],[4,-2.6]]){let D=b(N,0,O);s.tube(D[0],D[1],D[2],.2,.14,2,5,e.leaf),s.tube(D[0],D[1]+1.6,D[2],1.7,.2,3.4,8,e.leaf)}}{let u=g[1],p=f(u.s,u.d,u.k),T=p.yaw-u.k*Math.PI/2,M=d.at(p.x,p.z),E=s.put(p.x,0,p.z,T);for(let b of[-3.4,3.4]){let C=E(b,0,1.5);s.box(C[0],M-1.5,C[2],.4,4.6,10,T,e.ink),d.solid({x:C[0],z:C[2],hx:.2,hz:5,yaw:T,y0:M-1.5,y1:M+3.1})}{let b=E(0,0,-3.6);s.box(b[0],M-1.5,b[2],7.2,4.6,.4,T,e.ink),d.solid({x:b[0],z:b[2],hx:3.6,hz:.2,yaw:T,y0:M-1.5,y1:M+3.1})}let I=E(0,0,-1.2);m.push({x:I[0],y:d.at(I[0],I[2]),z:I[2],from:[E(0,0,11),E(0,0,5)]});for(let b=0;b<3;b++)for(let C=0;C<6;C++){let N=E(-2.65+C*1.06+b%2*.1,0,4.4);d.box(N[0],d.at(N[0],N[2])+b*.92,N[2],.46,.45,.46,T,{col:e.warm})}}{let u=[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]];u.forEach(([p,T],M)=>{let E=1.15+M%2*.25,I=M===3?2.1:1.15;s.tube(p,-1.6,T,I*1.15,I,1.6+E,8,e.ink),d.solid({x:p,z:T,r:I,y0:-2,y1:E})}),m.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,273],...u.slice(0,3).map(([p,T])=>[p,1.4,T])],back:u.slice(0,3).reverse().map(([p,T])=>[p,1.4,T])}),d.gap=[{x:63.1,z:279,w:1.6}]}d.solids.filter(u=>u.thin&&u.hx===.06&&u.x>60).forEach(u=>{u.z=(281.4+308)/2,u.hz=(308-281.4)/2});for(let[u,p]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[228,1.5],[230,.5]]){let T=f(u,p,1);d.box(T.x,d.at(T.x,T.z),T.z,.2,.36,.2,T.yaw,{cone:1,col:e.warm,kick:.9})}for(let[u,p,T]of[[52,1.6,.3],[141,-1.2,.3],[170,1.4,.36]]){let M=f(u,p,1);d.ball(M.x,d.at(M.x,M.z),M.z,T,{col:e.lamp,bounce:.62,kick:1.1})}for(let[u,p,T]of[[100,2.3,3],[214,-2.2,4]])for(let M=0;M<T;M++){let E=f(u+M%2*1,p,1);d.box(E.x,d.at(E.x,E.z)+(M>>1)*.72,E.z,.38,.35,.38,E.yaw+.1*M,{col:e.ink})}if(i){let u=(p,T)=>[60+p,34+T,460];s.ring(u,30,48,e.warm,5,2.4),s.ring(u,24,48,e.lamp,5,1.4);for(let p=0;p<24;p++){let T=p/24*6.283;s.line(u(Math.cos(T)*35,Math.sin(T)*35),u(Math.cos(T)*(p%2?41:48),Math.sin(T)*(p%2?41:48)),e.lamp,5,1.6)}}else for(let u=0;u<240;u++){let p=n()*6.283,T=.12+n()*1.3,M=300,E=Math.sin(p)*Math.cos(T)*M+40,I=Math.sin(T)*M,b=Math.cos(p)*Math.cos(T)*M+130,C=.5+n()*1.1;s.line([E-C,I,b],[E+C,I,b],e.road,5,1).line([E,I-C,b],[E,I+C,b],e.road,5,1)}let R=f(r-6,0,1),y=f(r-152,0,1);return{mode:"run",P:d,pal:e,W:t,frame:s,lights:i?[]:m,props:d.props,start:i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:17,z:3,yaw:0},gate:i?{x:y.x,y:y.y,z:y.z,yaw:y.yaw,r:2.3}:{x:R.x,y:1.4,z:R.z,yaw:0,r:2.3},water:0,sound:i?"home":"real",bound:u=>{u.x=Math.max(-74,Math.min(184,u.x)),u.z=Math.max(-50,Math.min(330,u.z))},route:(u,p)=>{let T=[],M=Math.sign(p-u)||1;for(let E=u+4*M;(p-E)*M>0;E+=5*M){let I=t.at(E);T.push([I[0],I[2],I[1]])}return T}}}var Yt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f8f5e",dim:"#a9d3b6",road:"#c98b3a",lamp:"#ff7a1a",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",hero:"#23324a"}).map(([i,t])=>[i,Es(t)]));Object.assign(Yt,{fog:.0042,day:1});var l_=[[0,182],[44,156],[98,122],[136,62],[128,-8],[98,-62],[56,-112],[0,-142],[-62,-126],[-108,-82],[-100,-22],[-132,38],[-94,96],[-38,102],[-12,66],[0,24]],Tr=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Rd=(i,t)=>{let e=Math.hypot(i,t),n=1-Math.min(1,Math.max(0,(e-158)/52));return n*n*(3-2*n)*(7+Tr(i,t,0,8,34,42)+Tr(i,t,-104,-52,26,44)+Tr(i,t,64,-112,13,48)+Tr(i,t,136,62,9,34)+Tr(i,t,-120,60,10,30)+Math.sin(i*.045)*Math.cos(t*.05+1)*2.4+Math.sin(i*.02+t*.027)*2)-3.2};function Cd(){let i=wr(l_),t=[];for(let S=0;S<=64;S++){let A=i.L*S/64,R=i.at(A),y=0;for(let u=-2;u<=2;u++){let p=i.at(A+u*9);y+=Rd(p[0],p[1])/5}t.push([R[0],R[1],Math.max(1.3,y)+(S>3&&S<61?Math.max(0,Math.sin(S*.86))*1.5:0)])}let e=wr(t),n=e.L,s=Rs(5),r=new yn,a=Ps(-216,-216,216,216,4,(S,A)=>{let R=e.near(S,A),y=Rd(S,A),u=Math.min(1,Math.max(0,(R.d-4.4)/15)),p=u*u*(3-2*u);return R.p[2]+(y-R.p[2])*p}),o=Ls({g:5.2,drag:.01,at:a.at}),c=(S,A)=>{let R=e.at(S);return{x:R[0]+Math.cos(R.yaw)*A,z:R[1]-Math.sin(R.yaw)*A,y:R[2],yaw:R.yaw}},h=(S,A)=>{let R=Math.hypot(S+104,A+52),y=Math.hypot(S-40,A+118),u=Math.hypot(S-132,A-50),p=Math.min(R,y,u);return p>78?null:p===R?Yt.red:p===y?Yt.green:Yt.blue},d=(S,A,R)=>S.map((y,u)=>y+(A[u]-y)*R);r.land(a,1,(S,A,R)=>{if(R<-.5)return null;let y=h(S,A);return y?d(Yt.dim,y,.34):Yt.dim});for(let A=-14;A<14;A++)for(let R=-14;R<14;R++){let y=A*26,u=R*26;Math.hypot(y,u)<176||r.line([y,0,u],[y+26,0,u],Yt.sea,7,.8).line([y,0,u],[y,0,u+26],Yt.sea,7,.6)}for(let S=0;S<n-2;S+=4){for(let A of[-2.7,2.7]){let R=c(S,A),y=c(Math.min(n,S+4),A);r.line([R.x,a.at(R.x,R.z)+.08,R.z],[y.x,a.at(y.x,y.z)+.08,y.z],Yt.road,0,1.5)}if(S%8===0){let A=c(S,0),R=c(S+2.4,0);r.line([A.x,a.at(A.x,A.z)+.08,A.z],[R.x,a.at(R.x,R.z)+.08,R.z],Yt.road,0,1)}}let m=[];for(let S of[118,330,505,742]){let A=c(S,0),R=a.at(A.x,A.z)-.1,y=r.box(A.x,R,A.z,4.4,.12,7,A.yaw,Yt.lamp,{slope:1.75,w:1.5});o.solid({x:A.x,z:A.z,hx:2.2,hz:3.5,yaw:A.yaw,y0:R-1,y1:R+.12,slope:1.75});for(let p=1;p<4;p++){let T=y(0,.16+p*.44,-3.5+p*1.75),M=y(-1.1,.05+(p-.35)*.44,-3.5+(p-.45)*1.75),E=y(1.1,.05+(p-.35)*.44,-3.5+(p-.45)*1.75);r.poly([M,T,E],Yt.lamp,!1,0,1.6)}let u=c(S-24,0);m.push({x:u.x,y:a.at(u.x,u.z)+1.5,z:u.z,yaw:u.yaw,r:2.5})}for(let S of[215,610,880]){let A=c(S,0);m.push({x:A.x,y:a.at(A.x,A.z)+1.5,z:A.z,yaw:A.yaw,r:2.5})}let l=(S,A,R,y,u)=>{r.tube(S,A,R,.22,.16,y*.25,5,u);for(let p=0;p<3;p++)r.tube(S,A+y*(.18+p*.24),R,y*(.27-p*.065),.04,y*.36,7,u,{turn:p*.08})},f=(S,A,R,y,u)=>{r.tube(S,A,R,.24,.14,y*.42,5,Yt.rock),r.tube(S,A+y*.34,R,y*.16,y*.33,y*.2,8,u),r.tube(S,A+y*.54,R,y*.33,y*.27,y*.22,8,u,{turn:.06}),r.tube(S,A+y*.76,R,y*.27,.05,y*.2,8,u)},g=(S,A,R,y)=>{let u=.5+s()*.4,p=.2;r.line([S,A,R],[S,A+u,R],Yt.ink,0,.8);let T=s()*3;for(let M=0;M<3;M++){let E=Math.cos(T+M*1.05)*p,I=Math.sin(T+M*1.05)*p;r.line([S-E,A+u+.05,R-I],[S+E,A+u+.05,R+I],y,0,1.2)}},v=[{x:158,z:34},{x:34,z:-146},{x:-78,z:-52}];for(let S=0;S<520;S++){let A=s()*6.283,R=Math.sqrt(s())*176,y=Math.cos(A)*R,u=Math.sin(A)*R,p=e.near(y,u),T=a.at(y,u);if(p.d<7.5||T<1||v.some(I=>Math.hypot(I.x-y,I.z-u)<11))continue;let M=h(y,u),E=5+s()*5;if(M===Yt.blue){if(s()<.12)f(y,T,u,E*.8,Yt.blue);else for(let I=0;I<4;I++){let b=y+s()*5-2.5,C=u+s()*5-2.5;e.near(b,C).d>3.4&&g(b,a.at(b,C),C,Yt.blue)}continue}if(!M&&s()<.72){s()<.6&&g(y,T,u,[Yt.lamp,Yt.red,Yt.blue][s()*3|0]);continue}M===Yt.red?f(y,T,u,E,Yt.red):l(y,T,u,E*1.2,Yt.green),o.solid({x:y,z:u,r:.34,y0:T-1,y1:T+E,thin:1})}for(let S=0;S<900;S++){let A=s()*n,R=(3.2+s()*5)*(s()<.5?1:-1),y=c(A,R),u=a.at(y.x,y.z),p=.25+s()*.35;r.line([y.x,u,y.z],[y.x+s()*.3-.15,u+p,y.z+s()*.3-.15],Yt.ink,0,.8)}for(let[S,A,R,y]of[[70,62,40,15],[-60,74,80,20],[-30,58,-60,12],[150,70,-90,18],[-170,66,-20,16]]){let u=[];for(let M=0;M<12;M++){let E=M/12*6.283,I=y*(.8+s()*.35);u.push([S+Math.cos(E)*I,A+s()*1.5,R+Math.sin(E)*I])}let p=[S+2,A-y*1.1,R],T=u.map(M=>[S+(M[0]-S)*.62,A-y*.42-s()*2,R+(M[2]-R)*.62]);u.forEach((M,E)=>{let I=u[(E+1)%12],b=T[E],C=T[(E+1)%12];r.tri([S,A+1,R],M,I).quad(M,I,C,b).tri(b,C,p),r.line(M,I,Yt.ink,5,1.3).line(b,C,Yt.rock,5).line(M,b,Yt.rock,5).line(b,p,Yt.rock,5)});for(let M=0;M<4;M++)l(S+s()*y-y/2,A+.6,R+s()*y-y/2,6,Yt.green)}for(let S=0;S<22;S++){let A=s()*6.283,R=130+s()*170,y=Math.cos(A)*R,u=Math.sin(A)*R,p=66+s()*50,T=16+s()*18,M=[Math.cos(A+1.57),Math.sin(A+1.57)],E=[];for(let I=0;I<=24;I++){let b=I/24*Math.PI,C=.32+.2*Math.abs(Math.sin(b*3.5+S));E.push([y+M[0]*Math.cos(b)*T,p+Math.sin(b)*T*C,u+M[1]*Math.cos(b)*T])}r.poly(E,Yt.cloud,!0,5,1.3)}let x=[[-44,128],[112,96],[-134,-18],[96,-120],[26,60]].map(([S,A])=>{let R=a.at(S,A),y=15;r.tube(S,R,A,1.5,.75,y,8,Yt.ink),r.tube(S,R+y,A,.95,.1,1.5,8,Yt.ink),o.solid({x:S,z:A,r:1.6,y0:R-1,y1:R+y});let u=new yn;for(let p=0;p<4;p++){let T=p*Math.PI/2,M=Math.cos(T),E=Math.sin(T),I=(b,C)=>[b*M-C*E,b*E+C*M,0];u.line(I(0,0),I(0,8),Yt.lamp,0,1.4).poly([I(0,1.5),I(1.7,1.5),I(1.7,8),I(0,8)],Yt.lamp);for(let b=1;b<6;b++)u.line(I(0,1.5+b*1.08),I(1.7,1.5+b*1.08),Yt.lamp,0,.7)}return{frame:u,x:S,y:R+y-.4,z:A+1.6,yaw:0}}),_=v.map(({x:S,z:A},R)=>{let y=e.near(S,A),u=a.at(S,A),p=y.p,T=[Yt.blue,Yt.green,Yt.red][R],M=[];for(let E=0;E<=10;E++){let I=E/10,b=p[0]+(S-p[0])*I,C=p[1]+(A-p[1])*I;M.push([b,a.at(b,C)+.1,C])}for(let E=0;E<10;E+=1)r.line(M[E],M[E].map((I,b)=>I+(M[E+1][b]-I)*.5),T,0,2);for(let E=0;E<8;E++){let I=E/8*6.283,b=S+Math.cos(I)*5.4,C=A+Math.sin(I)*5.4,N=a.at(b,C);e.near(b,C).d<4||(r.box(b,N-.5,C,.8,2.6+E%2*.9,.6,-I,Yt.rock,{g:R+1}),o.solid({x:b,z:C,r:.5,y0:N-1,y1:N+2.5,thin:1}))}return{x:S,y:u,z:A,s:y.s,col:T,from:[[p[0],p[2],p[1]]],back:[[p[0],p[2],p[1]]]}});for(let S=0;S<16;S++){let A=c(60+S*52,(s()<.5?-1:1)*(.8+s()*1.4));o.ball(A.x,a.at(A.x,A.z),A.z,.45+s()*.25,{col:[Yt.red,Yt.green,Yt.blue][S%3],bounce:.75,kick:1.3,drag:.35})}let w=c(n-3,0);return{mode:"bike",P:o,pal:Yt,W:e,frame:r,lights:_,props:o.props,rings:m,mills:x,start:{x:0,y:a.at(0,180),z:180,yaw:e.at(2).yaw},gate:{x:w.x,y:a.at(w.x,w.z),z:w.z,yaw:w.yaw,r:3.4},water:0,sound:"tria",bound:S=>{let A=Math.hypot(S.x,S.z);A>186&&(S.x*=186/A,S.z*=186/A)},route:(S,A)=>{let R=[],y=Math.sign(A-S)||1;for(let u=S+8*y;(A-u)*y>0;u+=8*y){let p=e.at(u);R.push([p[0],p[2],p[1]])}return R}}}var ge=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#5fc6ec",dim:"#1f5f8c",road:"#8fe6ff",lamp:"#ffe08a",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#3f86b4",hero:"#eafcff"}).map(([i,t])=>[i,Es(t)]));Object.assign(ge,{fog:.021,day:0});function Id(){let i=Rs(23),t=new yn,e=new yn,n=Ps(-96,-96,96,96,4,(l,f)=>{let g=Math.hypot(l,f);return-44+Math.max(0,g-52)**1.35*.17+Math.sin(l*.09)*Math.cos(f*.08)*2.4+Math.sin(l*.031+f*.043)*3}),s=Ls({g:-.25,drag:1.6,at:n.at}),r=n.at;t.land(n,1,()=>ge.dim);for(let f=-12;f<12;f++)for(let g=-12;g<12;g++){let v=f*9,x=g*9,_=Math.sin(f*3.1+g*1.7)*3;t.line([v+_,0,x],[v+9,0,x+_],ge.road,7,.9).line([v+_,0,x],[v,0,x+9],ge.ink,7,.7)}let a=(l,f,g,v,x)=>{let _=Math.cos(v),w=Math.sin(v),S=Math.cos(x),A=Math.sin(x);return(R,y,u)=>{let p=R*S-y*A,T=R*A+y*S;return[l+p*_+u*w,f+T,g-p*w+u*_]}},o=(l,f,g,v,x,_,w)=>{let S=a(l,r(l,f)-1.4,f,g,v),A=[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]].map(([y,u,p])=>S(y*x/2,u*w,p*_/2)),R=[S(-x/2,w*1.45,0),S(x/2,w*1.45,0)];for(let y of[[0,1,5,4],[1,2,6,5],[3,0,4,7]])t.quad(...y.map(u=>A[u]));t.quad(A[4],A[5],R[1],R[0]),t.poly([A[0],A[1],A[2],A[3]],ge.rock,!0).poly([A[4],A[5],A[6],A[7]],ge.ink,!0).line(R[0],R[1],ge.ink);for(let[y,u]of[[0,4],[1,5],[2,6],[3,7]])t.line(A[y],A[u],ge.ink);for(let[y,u]of[[4,0],[7,0],[5,1],[6,1]])t.line(A[y],R[u],ge.ink);for(let y=0;y<3;y++){let u=-x/3+y*x/3;t.poly([S(u-.5,w*.4,-_/2-.05),S(u+.5,w*.4,-_/2-.05),S(u+.5,w*.72,-_/2-.05),S(u-.5,w*.72,-_/2-.05)],ge.lamp,!0,1+y%3)}s.solid({x:l,z:f,hx:x/2,hz:_/2,yaw:g,y0:-60,y1:r(l,f)+w*1.1})};for(let[l,f,g,v,x,_,w]of[[-44,12,.6,.16,9,7,6],[-18,30,2.1,-.2,8,7,6],[44,-8,4,.12,10,8,8],[20,-40,1.2,-.14,8,7,5.5],[12,44,5.1,.24,9,7,6]])o(l,f,g,v,x,_,w);let c=(l,f,g,v)=>{let x=a(l,r(l,f)-.5,f,g,v);t.poly([x(0,0,0),x(0,6,0),x(.5,6.7,0),x(1.8,6.7,0)],ge.ink),t.poly([x(1.4,6.6,-.3),x(2.2,6.6,-.3),x(2.2,6.6,.3),x(1.4,6.6,.3)],ge.lamp,!0,1+(l>0?1:0),1.6);for(let _ of[1,1.8,2.6])t.line(x(1.8,6.5,0),x(_*1.4-.6,1,0),ge.lamp,1+(l>0?1:0),.5)};for(let l of[[-30,2,.4,.2],[-8,-10,2.8,-.14],[28,12,1.2,.26],[36,30,5.2,-.2],[-34,-34,3.3,.1],[4,22,.2,.3]])c(...l);for(let l=0;l<46;l++){let f=i()*6.283,g=14+i()*62,v=Math.cos(f)*g,x=Math.sin(f)*g,_=r(v,x)-1,w=2+i()*7,S=1.4+i()*3;t.tube(v,_,x,S,S*.55,w,6,ge.rock,{turn:i()}),t.tube(v,_+w,x,S*.55,.1,w*.25,6,ge.rock),S>2&&s.solid({x:v,z:x,r:S*.7,y0:-70,y1:_+w})}let h=[{x:-40,y:-34,z:-22},{x:40,y:-37,z:24},{x:-14,y:-13,z:52}];{let l=h[0];for(let f=0;f<4;f++){let g=5+f*.3,v=l.x+3+f*4.5;for(let x of[0,.7])t.ring((_,w)=>[v+x,l.y+w-.5,l.z+_],g,12,ge.ink,f<2?1:0,1.3);for(let x=0;x<12;x++){let _=x/12*6.283,w=Math.cos(_)*g,S=Math.sin(_)*g;t.line([v,l.y+S-.5,l.z+w],[v+.7,l.y+S-.5,l.z+w],ge.ink)}}}let d=(l,f,g)=>{let v=r(l,f),x=[l,v,f],_=Math.ceil(g/1.6);for(let w=1;w<=_;w++){let S=[l+Math.sin(w*.9+l)*.25,v+w*g/_,f+Math.cos(w*.7+f)*.25];if(e.line(x,S,ge.weed,6,1.1),w<_){let A=w%2?1:-1;e.line(S,[S[0]+.75*A,S[1]+.65,S[2]+.3*A],ge.weed,6,1),e.line([S[0]+.75*A,S[1]+.65,S[2]+.3*A],[S[0]+.1,S[1]+.9,S[2]],ge.weed,6,.8)}x=S}};for(let l=0;l<150;l++){let f=l<80,g=i()*6.283,v=f?5+i()*17:10+i()*58,x=(f?h[1].x:0)+Math.cos(g)*v,_=(f?h[1].z:0)+Math.sin(g)*v;Math.hypot(x,_)<74&&d(x,_,f?9+i()*11:4+i()*9)}for(let l=0;l<26;l++){let f=i()*6.283,g=8+i()*44,v=Math.cos(f)*g,x=Math.sin(f)*g,_=Math.max(r(v,x)+3,-34+i()*26),w=.25+i()*.3;s.box(v,_,x,w,w*1.2,w,i()*3,{col:l%3?ge.lamp:ge.ink,g:0,never:1,drag:.4,kick:.6})}let m=h.map((l,f)=>Object.assign({col:[ge.road,ge.weed,ge.jelly][f],float:1,from:f?[[l.x*.55,l.y+9,l.z*.55]]:[[-12,-26,-22],[-22,-33,-22]],back:f===0?[[-20,-30,-22]]:[[l.x*.7,l.y+10,l.z*.7]]},l));return{mode:"swim",P:s,pal:ge,frame:t,weed:e,lights:m,props:s.props,jelly:Array.from({length:20},(l,f)=>{let g=f<13,v=i()*6.283,x=g?4+i()*12:20+i()*36;return{x:(g?h[2].x:0)+Math.cos(v)*x,y:(g?h[2].y:-20)-5+i()*11,z:(g?h[2].z:0)+Math.sin(v)*x,r:.7+i()*1.2,p:i()*6}}),whale:{r:46,y:-17},fish:Array.from({length:5},(l,f)=>({n:22,r:12+f*7,y:-14-f*4.6,a:f*1.4,v:.1+.03*f})),start:{x:0,y:-7,z:-50,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,bound:l=>{let f=Math.hypot(l.x,l.z);f>72&&(l.x*=72/f,l.z*=72/f),l.y=Math.min(-.9,Math.max(r(l.x,l.z)+.9,l.y))}}}var Pd=["real","tria","athlon","home"],Ld={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},c_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Dd=i=>Pd[i.i],Yc=i=>i.lit.length>=Ld[Dd(i)].lights;function Nd(i,t){return i.done||i.lit.includes(t)||t<0||t>=Ld[Dd(i)].lights?!1:(i.lit.push(t),!0)}var Ud=i=>Object.assign(c_(),{i:Math.max(0,Pd.indexOf(i))});var nl=(i,t,e)=>Math.max(t,Math.min(e,i));var Fd=.008333333333333333,Od={x:0,y:0,z:0,w:1},Ar=(i,t)=>i<<16|t,Bd=Ar(1,15),h_=Ar(2,15),u_=Ar(4,1),d_=Ar(8,2),f_=Ar(4,3),p_={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function zd(i,t,e,n,s){let r=p_[e],a=new i.World({x:0,y:-t.g,z:0}),o=i.CoefficientCombineRule.Min,c=new Map,h=e==="swim";a.timestep=Fd;let d=(b,C,N)=>b.setFriction(C).setRestitution(N).setFrictionCombineRule(o).setRestitutionCombineRule(o),m=b=>a.createCollider(d(b,1,1).setCollisionGroups(Bd)),l=b=>({x:0,y:Math.sin(b/2),z:0,w:Math.cos(b/2)}),f=t.at.field;if(f){let b=new Float32Array(f.nx*f.nz);for(let O=0;O<f.nz;O++)for(let D=0;D<f.nx;D++)b[D*f.nz+O]=f.h[O*f.nx+D];let C=(f.nx-1)*f.step,N=(f.nz-1)*f.step;m(i.ColliderDesc.heightfield(f.nz-1,f.nx-1,b,{x:C,y:1,z:N}).setTranslation(f.x0+C/2,0,f.z0+N/2))}for(let b of t.solids){let C=(b.y1-b.y0)/2;if(!(C<=0))if(b.r)m(i.ColliderDesc.cylinder(C,b.r).setTranslation(b.x,b.y0+C,b.z));else if(b.slope){let N=[];for(let D of[-b.hx,b.hx])for(let B of[-b.hz,b.hz])N.push(D,b.y0,B,D,b.y1+(B>0?b.slope:0),B);let O=i.ColliderDesc.convexHull(new Float32Array(N));O&&m(O.setTranslation(b.x,0,b.z).setRotation(l(b.yaw||0)))}else m(i.ColliderDesc.cuboid(b.hx,C,b.hz).setTranslation(b.x,b.y0+C,b.z).setRotation(l(b.yaw||0)))}h&&s!==null&&m(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let g=t.g>0?t.g:1;for(let b of t.props){b.c=b.home.c.slice(),b.rot=b.home.rot.slice();let[C,N,O]=b.c,D=b.rot,B=i.RigidBodyDesc.dynamic().setTranslation(C,N,O).setRotation({x:D[0],y:D[1],z:D[2],w:D[3]}).setLinearDamping((t.drag||0)+(b.drag||0)).setAngularDamping((t.drag||0)+(b.drag||0)+.15).setCcdEnabled(!!b.r).setGravityScale(b.g==null||!t.g?1:b.g/t.g),k=b.body=a.createRigidBody(B),G=nt=>a.createCollider(d(nt,b.fric,b.bounce).setCollisionGroups(h_),k);if(b.r){let nt=.6666666666666666*b.mass*b.r*b.r;G(i.ColliderDesc.ball(b.r).setMassProperties(b.mass,{x:0,y:0,z:0},{x:nt,y:nt,z:nt},Od))}else b.cone?(G(i.ColliderDesc.cuboid(b.hx,.02,b.hz).setTranslation(0,.02-b.hy,0).setMass(b.mass*.65)),G(i.ColliderDesc.cone(b.hy-.02,b.hx*.72).setTranslation(0,.02,0).setMass(b.mass*.35))):G(i.ColliderDesc.cuboid(b.hx,b.hy,b.hz).setMass(b.mass));c.set(k.handle,b),b.vol=b.r?4.19*b.r**3:b.cone?b.hx*b.hz*b.hy*2:b.hx*b.hy*b.hz*8,b.half=b.r||b.hy,b.was={x:0,y:0,z:0},k.sleep()}let v=t.movers.map(b=>{let C=b(0),N=a.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(C.x,C.y+C.hy,C.z).setRotation(l(C.yaw||0)));return a.createCollider(d(i.ColliderDesc.cuboid(C.hx,C.hy,C.hz),1,.2).setCollisionGroups(Bd),N),[b,N]}),x=h?0:(r.tall-r.low-2*r.r)/2,_=h?0:r.low+r.r+x,w=a.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+_,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),S=a.createCollider(d(h?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(x,r.r),0,0).setMass(r.mass).setCollisionGroups(h?f_:u_),w),A=h?S:a.createCollider(d(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-_,0).setCollisionGroups(d_),w),R=h?null:new i.Ball(r.foot),y=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),u={x:0,y:-1,z:0},p={R:i,W:a,me:w,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0};function T(b,C){let N=a.castShape(b,Od,u,R,0,_-r.foot+C,!0,void 0,void 0,void 0,w);if(!N)return null;let O=b.y-N.time_of_impact-r.foot,D=N.normal1;y.origin=b;let B=a.castRayAndGetNormal(y,_+C+.3,!0,void 0,void 0,void 0,w);if(B){let G=b.y-B.timeOfImpact;Math.abs(G-O)<.14&&(O=G,D=B.normal)}let k=(B&&Math.abs(b.y-B.timeOfImpact-O)<1e-6?B:N).collider.parent();return{y:O,n:D,b:k&&c.get(k.handle)||null,o:k}}function M(b,C){let N=null;return a.contactPairsWith(A,O=>{let D=O.parent(),B=D&&c.get(D.handle);if(!B||N)return;let k=!1;if(a.contactPair(A,O,W=>{W.numContacts()>0&&(k=!0)}),!k)return;let G=w.translation(),nt=D.translation();(nt.x-G.x)*b+(nt.z-G.z)*C>0&&(N=B)}),N}function E(b,C){let N=b.body,O=N.translation(),[D,B,k]=t.basis({rot:Object.values(N.rotation())}),G=(b.r||b.hx)/2,nt=(b.r||b.hy)/2,W=(b.r||b.hz)/2,U=Math.abs(D[1])*G+Math.abs(B[1])*nt+Math.abs(k[1])*W;for(let H=0;H<8;H++){let z=H&1?G:-G,K=H&2?nt:-nt,Z=H&4?W:-W,Y={x:O.x+D[0]*z+B[0]*K+k[0]*Z,y:O.y+D[1]*z+B[1]*K+k[1]*Z,z:O.z+D[2]*z+B[2]*K+k[2]*Z},J=nl((s-Y.y+U)/(2*U),0,1);if(!J)continue;let lt=N.velocityAtPoint(Y),ot=b.mass/8,ut=J*b.vol/8*1e3*t.g,mt=Math.min(.12,9*C*Math.sqrt(J));N.applyImpulseAtPoint({x:-lt.x*ot*mt*.2,y:Math.min(ut,ot*t.g*8)*C-lt.y*ot*mt,z:-lt.z*ot*mt*.2},Y,!0)}}p.go=(b,C,N)=>{let O=Math.max(1,Math.round(N/Fd)),D=N/O,B={land:0,hit:0};a.timestep=D,p.push=0;for(let k=0;k<O;k++){let G=w.translation(),nt=w.linvel(),W=nt.x,U=nt.y,H=nt.z,z=Math.hypot(C.x,C.z),K=z>.1?M(C.x/z,C.z/z):null;p.touch=K;let Z=r.push/r.mass*D;if(h){C.kick&&!k&&(W+=C.kick[0],U+=C.kick[1],H+=C.kick[2]);let Y=1-Math.exp(-D*C.soft),J=(C.x-W)*Y,lt=(C.y-U)*Y,ot=(C.z-H)*Y;if(K){let ut=Math.hypot(J,lt,ot),mt=ut>Z?Z/ut:1;J*=mt,lt*=mt,ot*=mt,p.push=Math.min(ut,Z)/D*r.mass}W+=J,U+=lt,H+=ot}else{p.off-=D,C.up&&!k&&(p.on&&p.on.body.applyImpulseAtPoint({x:0,y:-r.mass*C.up,z:0},{x:G.x,y:G.y-_,z:G.z},!0),U=C.up+Math.max(0,U*.6),p.ground=!1,p.on=null,p.off=.12);let Y=p.off>0?null:T(G,p.ground?r.stick:.03),J=G.y-_,lt=0,ot=0;if(Y&&(p.ground||U<=.5)&&Y.n.y>.35){p.ground||(B.land=Math.max(B.land,-U),Y.b&&Y.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,U),z:0},{x:G.x,y:Y.y,z:G.z},!0),p.ground=!0,U=0),p.n=Y.n,p.on=Y.b;let Ht=0;if(Y.o&&!Y.o.isFixed()){let ne=Y.o.velocityAtPoint({x:G.x,y:Y.y,z:G.z});lt=ne.x,Ht=ne.y,ot=ne.z}let Ft=nl(-(Y.n.x*(W-lt)+Y.n.z*(H-ot))/Y.n.y,-12,12),fe=nl((Y.y-J)*900+(Ft+Ht-U)*60,e==="bike"?-t.g:-90,160);U+=fe*D,Y.b&&Y.o.applyImpulseAtPoint({x:0,y:-r.mass*nl(fe+t.g,0,30)*D,z:0},{x:G.x,y:Y.y,z:G.z},!0)}else p.ground=!1,p.on=null,p.n={x:0,y:1,z:0},U-=t.g*D,C.cut&&U>1.6&&(U-=14*D);let ut=C.x+lt-W,mt=C.z+ot-H,ft=Math.hypot(ut,mt),pt=K?Math.min(Z,C.acc*D):(p.ground?C.acc:C.air)*D,Ut=ft>pt?pt/ft:1;K&&(p.push=Math.min(ft,pt)/D*r.mass),W+=ut*Ut,H+=mt*Ut}w.setLinvel({x:W,y:U,z:H},!0),p.on&&p.on.body&&p.on.body.wakeUp();for(let[Y,J]of v){let lt=Y(p.time+D);J.setNextKinematicTranslation({x:lt.x,y:lt.y+lt.hy,z:lt.z}),J.setNextKinematicRotation(l(lt.yaw||0))}for(let Y of t.props){let J=Y.body;J.isSleeping()||(!h&&s!=null&&J.translation().y-Y.R<s&&E(Y,D),Y.was=J.linvel())}a.step(),p.time+=D;for(let Y of t.props){let J=Y.body;if(J.isSleeping())continue;let lt=J.translation(),ot=J.rotation(),ut=J.linvel();Y.c[0]=lt.x,Y.c[1]=lt.y,Y.c[2]=lt.z,Y.rot=[ot.x,ot.y,ot.z,ot.w];let mt=Math.hypot(ut.x-Y.was.x,ut.y-Y.was.y+t.g*D,ut.z-Y.was.z);mt>.5&&Math.hypot(lt.x-b.x,lt.z-b.z)<14&&(B.hit=Math.max(B.hit,mt)),(lt.y<-90||!Number.isFinite(lt.y))&&p.back(Y)}}return I(b),B};let I=b=>{let C=w.translation(),N=w.linvel();b.x=C.x,b.y=C.y-_,b.z=C.z,b.vx=N.x,b.vy=N.y,b.vz=N.z,b.air=!h&&!p.ground};return p.move=(b,C)=>{w.setTranslation({x:b.x,y:b.y+_,z:b.z},!0),C&&(w.setLinvel({x:0,y:0,z:0},!0),p.ground=!1,p.off=0,p.on=null)},p.back=b=>{let{c:C,rot:N}=b.home;b.c=C.slice(),b.rot=N.slice(),b.body.setTranslation({x:C[0],y:C[1],z:C[2]},!0),b.body.setRotation({x:N[0],y:N[1],z:N[2],w:N[3]},!0),b.body.setLinvel({x:0,y:0,z:0},!0),b.body.setAngvel({x:0,y:0,z:0},!0)},p.free=()=>{for(let b of t.props)b.body=null;a.free()},p}var Ri=(i,t,e)=>Math.max(t,Math.min(e,i)),Er=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},m_={real:()=>qc(!1),tria:Cd,athlon:Id,home:()=>qc(!0)},g_={run:1.9,bike:3.4,swim:3};function kd(i,t){let e=m_[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,space:zd(t,e.P,e.mode,n,e.water)}}var vn=(i,t,e)=>i.ev.push({type:t,v:e});function Zc(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function $c(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,a=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){vn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==a)&&i.space.move(e)}var Kc=(i,t)=>{t.land>.8&&vn(i,"land",t.land),t.hit>0&&vn(i,"bump",t.hit)};function x_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Zc(n,t,e),n.warm=Ri(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let a=5.4+1.3*n.warm;n.coy=n.air?n.coy-e:.12;let o=0;n.buf>0&&n.coy>0&&(o=4.8,n.buf=n.coy=0,vn(i,"jump")),Kc(i,i.space.go(n,{x:t.x*a,z:t.z*a,acc:22,air:7,up:o,cut:!t.hold},e));let c=Math.hypot(n.vx,n.vz),h=n.yaw;n.acc+=((c-n.v)/e-n.acc)*Math.min(1,e*8),n.v=c;let d=r>.1&&c<1?Math.atan2(t.x,t.z):c>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=Er(n.yaw,d)*Math.min(1,e*12),n.bank+=(Ri(Er(h,n.yaw)/e*c*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let m=Math.sin(n.yaw),l=Math.cos(n.yaw);n.slope+=((s.at(n.x+m,n.z+l)-s.at(n.x-m,n.z-l))/2-n.slope)*Math.min(1,e*6),$c(i,e)}function __(i,t,e){let n=i.b,s=i.w,r=s.P,a=Math.min(1,Math.hypot(t.x,t.z));Zc(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let o=0,c=0;if(a>.1){o=Er(n.yaw,Math.atan2(t.x,t.z));let w=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),S=Ri(o*5,-w,w)*e;n.yaw+=S,c=S/e*n.v*.055}n.bank+=(Ri(c,-.55,.55)-n.bank)*Math.min(1,e*7);let h=n.boost>0?15:10.5,d=a*h*(Math.abs(o)>1.2?.35:1);n.coast=a<.1,n.air||(n.v+=Ri(d-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5)*e)-n.slope*r.g*.32*e,n.v=Ri(n.v,0,18));let m=0;n.buf>0&&!n.air&&(m=3.6,n.buf=0,vn(i,"jump"));let l=Math.sin(n.yaw),f=Math.cos(n.yaw),g=n.v;Kc(i,i.space.go(n,{x:l*n.v,z:f*n.v,acc:45,air:3,up:m},e));let v=n.vx*l+n.vz*f;v<n.v*.6&&(g>5&&vn(i,"bump",g),n.v=Math.max(a>.1?1.2:0,v));let x=(r.floor(n.x+l*.6,n.z+f*.6,n.y)-r.floor(n.x-l*.6,n.z-f*.6,n.y))/1.2;n.slope+=((n.air?0:Ri(x,-1,1))-n.slope)*Math.min(1,e*9);let _=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(_-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(w=>{n.boost<1&&Math.hypot(w.x-n.x,w.z-n.z)<w.r+.6&&Math.abs(n.y+.8-w.y)<w.r&&(n.boost=1.6,w.hit=i.t,vn(i,"ring",w))}),$c(i,e)}function y_(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Zc(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let c=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*c,Math.sin(n.pitch),Math.cos(n.yaw)*c]).map(d=>d*4.2),vn(i,"swish")}let a=3.7;Kc(i,i.space.go(n,{x:t.x*a,y:(t.y||0)*a+(s>.1?0:.12),z:t.z*a,soft:s>.1?1.9:.9,kick:r},e)),$c(i,e);let o=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(o,n.vy),o>.25){let c=n.yaw;n.yaw+=Er(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Ri(Er(c,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,o)):0)-n.pitch)*Math.min(1,e*4)}var v_={run:x_,bike:__,swim:y_};function Vd(i,t,e,n){if(i.over)return;let s=i.b,r=i.w;i.t+=n,v_[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),r.lights.forEach((c,h)=>{if(t.lit.includes(h))return;(c.float?Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z):Math.abs(c.y-s.y)<2.5?Math.hypot(c.x-s.x,c.z-s.z):99)<g_[s.mode]&&Nd(t,h)&&(s.joy=2.5,vn(i,"light",h),Yc(t)&&vn(i,"open"))});let a=r.gate,o=Math.hypot(a.x-s.x,a.up?a.y-s.y:0,a.z-s.z);o<a.r*.9&&Math.abs(a.y-s.y)<4?Yc(t)?(i.over=!0,vn(i,"gate")):i.near||(i.near=!0,vn(i,"shut",r.lights.length-t.lit.length)):o>a.r+3&&(i.near=!1)}function Gd(i,t){let e=null,n=1e9;i.w.lights.forEach((r,a)=>{if(t.lit.includes(a))return;let o=Math.hypot(r.x-i.b.x,r.z-i.b.z);o<n&&(n=o,e={x:r.x,y:r.y+(r.float?0:1.2),z:r.z,n:a})});let s=i.w.gate;return e||{x:s.x,y:s.y+(s.up?0:1.6),z:s.z,n:-1}}var M_={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Jc={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Hd(){let i=null,t,e,n=null,s=!0,r="",a=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let l=i.createDynamicsCompressor();t.connect(l),l.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let f=e.getChannelData(0),g=0;for(let v=0;v<f.length;v++)g=g*.6+(Math.random()*2-1)*.4,f[v]=g}i.resume()}catch{i=null}},o=()=>{if(n){let l=n;n=null,l.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>l.all.forEach(f=>{try{f.stop()}catch{}}),2500)}},c=l=>{if(r=l,!i||!s)return;o();let f=i.createGain(),g=i.currentTime,v=[];f.gain.value=0,f.gain.setTargetAtTime(1,g,1.6),f.connect(t);let x=i.createBiquadFilter();x.type="lowpass",x.frequency.value=l==="athlon"?520:1300,x.connect(f),M_[l].forEach((A,R)=>{for(let y of[-3,4]){let u=i.createOscillator(),p=i.createGain(),T=i.createOscillator(),M=i.createGain();u.type=R?"triangle":"sine",u.frequency.value=A/(R?1:2),u.detune.value=y,p.gain.value=.017,T.frequency.value=.05+R*.023+(y>0?.011:0),M.gain.value=.013,T.connect(M),M.connect(p.gain),u.connect(p),p.connect(x),u.start(),T.start(),v.push(u,T)}});let _=i.createBufferSource(),w=i.createBiquadFilter(),S=i.createGain();_.buffer=e,_.loop=!0,w.type="lowpass",w.frequency.value=Jc[l][0],S.gain.value=Jc[l][1],_.connect(w),w.connect(S),S.connect(f),_.start(),v.push(_),n={g:f,all:v,n:S,f:w,k:l}},h=(l,f,g,v,x)=>{let _=i.currentTime+f,w=i.createOscillator(),S=i.createGain();w.type=x||"sine",w.frequency.value=l,S.gain.setValueAtTime(0,_),S.gain.linearRampToValueAtTime(v,_+.012),S.gain.exponentialRampToValueAtTime(1e-4,_+g),w.connect(S),S.connect(t),w.start(_),w.stop(_+g+.05)},d=(l,f,g,v)=>{let x=i.currentTime,_=i.createBufferSource(),w=i.createBiquadFilter(),S=i.createGain();_.buffer=e,_.playbackRate.value=.8+Math.random()*.4,w.type="bandpass",w.frequency.value=l,w.Q.value=v||.8,S.gain.setValueAtTime(g,x),S.gain.exponentialRampToValueAtTime(1e-4,x+f),_.connect(w),w.connect(S),S.connect(t),_.start(x,Math.random()),_.stop(x+f)},m=()=>i&&s&&i.state==="running";return{start:a,world:c,stop:o,get on(){return s},set(l){s=l,l?(a(),r&&c(r)):i&&(o(),i.suspend())},hide(l){i&&(l?i.suspend():s&&i.resume())},speed(l){m()&&n&&n.n.gain.setTargetAtTime(Jc[n.k][1]*(1+l*.32),i.currentTime,.2)},step(l){m()&&d(170+Math.random()*60,.09,.1+l*.025,1.1)},jump(){m()&&d(520,.22,.1)},land(l){m()&&d(110,.2,Math.min(.5,.12+l*.04),.9)},bump(l){m()&&d(260+Math.random()*200,.12,Math.min(.4,.1+l*.04),2)},swish(){m()&&d(380,.7,.22,.5)},ring(){m()&&(d(1400,.7,.2,.6),h(587,0,.6,.06),h(880,.07,.7,.06))},lamp(l){if(!m())return;let f=[523.3,659.3,784,1046.5,1318.5];for(let g=0;g<=l+1;g++)h(f[g],g*.11,1.5,.12),h(f[g]*2,g*.11,.7,.03)},gate(){m()&&[261.6,392,523.3,659.3,784,1046.5].forEach((l,f)=>h(l,f*.09,2.2,.08,"triangle"))}}}var S_="vendor/rapier.js",th=null,re=i=>document.getElementById(i),qd="triathlon-worlds-v1",jc=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,b_=i=>Math.atan2(Math.sin(i),Math.cos(i)),oh={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},Yd={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF"},w_={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},eh=new URLSearchParams(location.search),ai=od(),Ne=Hd(),Te={world:"real",who:"rina",sound:!0};try{Object.assign(Te,JSON.parse(localStorage.getItem(qd))||{})}catch{}eh.get("world")&&(Te.world=eh.get("world"));oh[Te.world]||(Te.world="real");Yd[Te.who]||(Te.who="rina");var Zd=()=>{try{localStorage.setItem(qd,JSON.stringify(Te))}catch{}},oi=null,$d=null,we=null,Xn=null,sl=null,pn="load",rl=0,nh=0,ih=0,Wd={},Rr=(i,t)=>{re("say").textContent=i,re("say").style.opacity=1,ih=t||3},lh=()=>{for(let[i,t]of[["worlds","world"],["who","who"]])for(let e of re(i).children)e.setAttribute("aria-pressed",e.dataset.v===Te[t]);re("snd").textContent=Te.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057"};function T_(i){let t=document.documentElement;t.style.setProperty("--bg",jc(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",jc(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=jc(i.bg)}function ch(){we&&we.space.free(),Xn=Ud(Te.world),we=kd(Te.world,th),oi.reset(),oi.world(we),T_(we.w.pal),ai.reset(we.b),re("dots").innerHTML=we.w.lights.map(()=>"<i></i>").join(""),Jd()}function Kd(){sl=Wd[Te.who]||(Wd[Te.who]=$d.make(Te.who)),oi.setHero(sl)}var Jd=()=>{[...re("dots").children].forEach((i,t)=>{i.className=t<Xn.lit.length?"on":""}),re("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${Xn.lit.length} / ${we.w.lights.length}`)},hh=cd({canvas:re("cv"),stick:re("stick"),button:re("act"),on:()=>pn==="play",look:(i,t)=>ai.look(i,t)});function jd(){Te.sound&&(Ne.start(),Ne.world(we.w.sound)),pn="play",document.body.className="play",re("top").hidden=!0;for(let i of["bar","near","act"])re(i).hidden=!1;re("act").textContent=oh[Te.world][2],document.activeElement.blur(),ai.reset(we.b),Rr(w_[we.b.mode][matchMedia("(pointer:coarse)").matches?1:0],7)}function al(i){pn="top",hh.calm(),document.body.className="",re("top").hidden=!1;for(let t of["bar","near","act"])re(t).hidden=!0;re("say").style.opacity=0,re("lead").textContent=i||re("lead").dataset.v,Ne.stop&&Ne.on&&A_(),ch(),re("go").focus({preventScroll:!0})}var A_=()=>{try{Ne.stop()}catch{}},Xd={light:i=>{Jd(),Ne.lamp(Xn.lit.length),Xn.lit.length<we.w.lights.length&&Rr(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u3042\u3068${we.w.lights.length-Xn.lit.length}\u3064`)},open:()=>Rr("\u706F\u304C3\u3064\u3068\u3082\u3063\u305F\u3002\u9580\u304C\u958B\u3044\u305F",5),shut:i=>Rr(`\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u304C\u3042\u3068${i}\u3064`),splash:()=>{Ne.swish(),Rr("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Ne.jump(),land:i=>Ne.land(i),bump:i=>Ne.bump(i),swish:()=>Ne.swish(),ring:()=>Ne.ring(),gate:()=>{Ne.gate(),pn="end",setTimeout(()=>al("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}};function sh(i){rl+=i;let t=we.b;if(pn==="play"){let e=hh.read();t.mode!=="swim"&&e.qe&&ai.look(-e.qe*1.9*i,0),Vd(we,Xn,ai.steer(e,t.mode),i),ai.step(t,e,i);for(let n of we.ev.splice(0))Xd[n.type]&&Xd[n.type](n.v);Ne.speed(t.v)}sl.set({...t,joy:t.joy>0},rl,i),pn==="play"&&sl.hit&&t.mode==="run"&&!t.air&&Ne.step(t.v),ih>0&&(ih-=i)<=0&&(re("say").style.opacity=0)}function rh(i){if(ai.place(oi.cam,we,i,pn==="top",rl),oi.draw(we,Xn,rl,i),pn!=="play")return;let t=Gd(we,Xn),e=we.b,n=Math.hypot(t.x-e.x,t.z-e.z,e.mode==="swim"?t.y-e.y:0),s=e.mode==="swim"&&Math.abs(t.y-e.y)>4?t.y>e.y?"\uFF08\u4E0A\u306E\u307B\u3046\uFF09":"\uFF08\u4E0B\u306E\u307B\u3046\uFF09":"";re("dist").textContent=`${t.n<0?"\u9580":"\u706F"}\u307E\u3067 ${Math.round(n)}m${s}`,re("arw").setAttribute("transform",`rotate(${(-b_(Math.atan2(t.x-e.x,t.z-e.z)-ai.yaw)*57.2958).toFixed(1)})`)}var ah=2,il=0,Qc=0,uh=()=>oi.size(innerWidth,innerHeight,ah);function Qd(i){requestAnimationFrame(Qd);let t=i-nh,e=Math.min(.05,t/1e3);nh=i,!(document.hidden||!we)&&(++Qc>40&&t<300&&(il+=(t-il)*.04,il>30&&ah>.8&&Qc>100&&(ah-=.4,Qc=0,il=0,uh())),sh(e),rh(e))}re("worlds").innerHTML=Object.entries(oh).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");re("who").innerHTML=Object.entries(Yd).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");re("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||pn!=="top")return;let e=t.parentNode.id==="who"?"who":"world";Te[e]!==t.dataset.v&&(Te[e]=t.dataset.v,Zd(),lh(),e==="who"?Kd():ch())});re("go").addEventListener("click",()=>{pn==="top"&&jd()});re("back").addEventListener("click",()=>al());re("snd").addEventListener("click",()=>{Te.sound=!Te.sound,Zd(),lh(),Ne.set(Te.sound),Te.sound&&Ne.world(we.w.sound),re("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&pn==="play"&&al()});addEventListener("resize",()=>oi&&uh());document.addEventListener("visibilitychange",()=>Ne.hide(document.hidden));(async()=>{lh();try{oi=ad(re("cv"))}catch{re("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([Ed("frame.bin?v=1"),import(new URL(S_,location.href).href)]);$d=i,th=t.default,await th.init()}catch(i){re("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}Te.sound||Ne.set(!1),uh(),ch(),Kd(),pn="top",re("go").disabled=!1,re("go").textContent="\u3053\u306E\u4E16\u754C\u3078\u5165\u308B",window.__tri={V:oi,C:ai,inp:hh,tick:sh,draw:rh,play:jd,title:al,snd:Ne,get G(){return we},get S(){return Xn},get mode(){return pn}},eh.has("still")?(sh(1/60),rh(1/60)):requestAnimationFrame(i=>{nh=i,Qd(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
