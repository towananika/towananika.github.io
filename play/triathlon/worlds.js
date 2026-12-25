(()=>{var af=Object.create;var ph=Object.defineProperty;var of=Object.getOwnPropertyDescriptor;var lf=Object.getOwnPropertyNames;var cf=Object.getPrototypeOf,hf=Object.prototype.hasOwnProperty;var mh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Pr=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var uf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of lf(t))!hf.call(i,s)&&s!==e&&ph(i,s,{get:()=>t[s],enumerable:!(n=of(t,s))||n.enumerable});return i};var Lr=(i,t,e)=>(e=i!=null?af(cf(i)):{},uf(t||!i||!i.__esModule?ph(e,"default",{value:i,enumerable:!0}):e,i));var Oc=Pr((v1,Xo)=>{(function(i){"use strict";let t=(c,f,p)=>c.map((v,g)=>v+f[g]*(p??1)),e=(c,f)=>c.map((p,v)=>p-f[v]),n=(c,f)=>c[0]*f[0]+c[1]*f[1]+c[2]*f[2],s=c=>{let f=Math.hypot(c[0],c[1],c[2])||1;return[c[0]/f,c[1]/f,c[2]/f]},r=(c,f)=>[c[1]*f[2]-c[2]*f[1],c[2]*f[0]-c[0]*f[2],c[0]*f[1]-c[1]*f[0]],a=(c,f,p)=>c.map((v,g)=>v+(f[g]-v)*p),o=(c,f,p)=>c+(f-c)*p,l=(c,f,p)=>Math.max(f,Math.min(p,c)),h={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(c,f,p){let v=s(a(f,s(t(c,f,.42)),p)),g=n(v,c),y=l(g,-.342,.588),w=s(r(c,[1,0,0])),S=e(v,c.map(E=>E*g)),T=n(S,w)>.02?s(S):w;return s(t(T.map(E=>E*Math.sqrt(1-y*y)),c,y))}function m(c,f){let p=c.q,v=s(p.sp),g=(k,N,z)=>{let B=[Math.cos(N),z||0,-Math.sin(N)],$=n(k,B);return s(e(B,[k[0]*$,k[1]*$,k[2]*$]))},y=s([Math.cos(p.pt||0),p.pdrop||0,-Math.sin(p.pt||0)]),w=g(v,p.pt||0,(p.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,v,h.lo);let T=s(p.ch),E=g(T,p.tw||0,-(p.pdrop||0)*.5),_=r(E,T),u=s(p.hd);S.che=t(S.wai,T,h.up),S.nec=t(t(S.che,s(a(T,u,.4)),h.neck),_,.008),S.hea=t(t(S.nec,u,h.head*.92),[0,0,1],.012);for(let[k,N]of[["L",1],["R",-1]]){let z=p["g"+k]||0,B=s(p["a"+k]),$=Math.max(0,B[1]+.25);S["sh"+k]=t(t(t(S.che,E,(h.sh-$*.022)*N),T,-.034+$*.05+(p.br||0)*.02),_,z),S["el"+k]=t(S["sh"+k],B,h.ua);let Y=s(p["f"+k]);S["wr"+k]=t(S["el"+k],Y,h.fa),S["fd"+k]=Y,S["ha"+k]=t(S["wr"+k],Y,.075),S["hi"+k]=t(t(S.pel,y,h.hip*N),v,-.03);let J=s(p["t"+k]),tt=s(p["s"+k]);S["kn"+k]=t(S["hi"+k],J,h.thigh),S["an"+k]=t(S["kn"+k],tt,h.shin);let ht=p["p"+k],lt=p["y"+k]||0,pt=[Math.sin(lt),0,Math.cos(lt)],mt=s(e(pt,[tt[0]*n(pt,tt)*.3,tt[1]*n(pt,tt)*.3,tt[2]*n(pt,tt)*.3])),ft=p["d"+k]?s(p["d"+k]):d(tt,pt,l(ht,0,1)),it=s(r([1,0,0],ft));!p["d"+k]&&it[1]>0&&Math.abs(it[1])>.02&&ht<.2&&it.forEach((It,Ct)=>it[Ct]=-It);let Mt=n(it,tt)<0?it.map(It=>-It):it;S["fw"+k]=ft,S["so"+k]=Mt,S["tw"+k]=p["e"+k]?s(p["e"+k]):s(t(ft,Mt,-.62*l(ht,0,1)*(tt[2]<-.1&&tt[1]<-.5?1:.25))),S["he"+k]=t(t(S["an"+k],ft,-.052),Mt,h.ank),S["ba"+k]=t(t(S["an"+k],ft,.098),Mt,h.ank),S["to"+k]=t(S["ba"+k],S["tw"+k],.062),S["b0"+k]=S["he"+k],S["b1"+k]=t(S["ba"+k],Mt,.004),S["b2"+k]=S["to"+k]}let x=9;for(let k of["b0L","b1L","b2L","b0R","b1R","b2R"])x=Math.min(x,S[k][1]);c.lo!=null&&(x=c.lo);let M=p.w>=0?o(S.anL[2],S.anR[2],p.w):0,b=Math.cos(c.yaw),A=Math.sin(c.yaw),R=Math.cos(c.bank||0),P=Math.sin(c.bank||0),D=k=>{let N=k[1]-x,z=k[0]*R-N*P,B=k[0]*P+N*R,$=k[2]-M;return[z*b+$*A+f[0],B,-z*A+$*b+f[2]]},O=D([0,0,0]),V=k=>e(D(k),O),F={},H=/^(so|fw|tw|fd)[LR]$/;for(let k in S)F[k]=H.test(k)?V(S[k]):D(S[k]);F.low=x,F.up=V(v),F.left=V(w),F.cu=V(T),F.cl=V(E),F.cf=V(_),F.pf=V(r(w,v)),F.hu=V(u);let W=p.hy||0,I=[Math.sin(W),0,Math.cos(W)],q=n(u,I);return F.hf=V(s(e(I,u.map(k=>k*q)))),F.bodyL=V([1,0,0]),F.ground=[f[0],0,f[2]],F}i.LightJoints={L:h,joints:m},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var ud=Pr((M1,qo)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof mh<"u"&&Oc();function s(r,a,o,l){let h=l!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,d=o||0,m=Object.assign({},h,{ch:[h.ch[0],h.ch[1],h.ch[2]-.012*d],br:.25*d});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var dd=Pr((b1,Yo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,l=9.8,h=.052,d=.062,m=(N,z,B)=>Math.max(z,Math.min(B,N)),c=(N,z,B)=>N+(z-N)*B,f=N=>(N=m(N,0,1),N*N*(3-2*N)),p=N=>(N%1+1)%1,v=N=>{let z=Math.hypot(...N)||1;return N.map(B=>B/z)},g=(N,z,B)=>v(N.map(($,Y)=>c($,z[Y],B)));function y(N,z){let B=0;for(;B<N.length-2&&N[B+1][0]<=z;)B++;let $=N[B],Y=N[B+1],J=N[B-1]||[2*$[0]-Y[0],$[1]],tt=N[B+2]||[2*Y[0]-$[0],Y[1]],ht=Y[0]-$[0],lt=m((z-$[0])/ht,0,1),pt=(Y[1]-J[1])/(Y[0]-J[0])*ht,mt=(tt[1]-$[1])/(tt[0]-$[0])*ht,ft=lt*lt,it=ft*lt;return(2*it-3*ft+1)*$[1]+(it-2*ft+lt)*pt+(-2*it+3*ft)*Y[1]+(it-ft)*mt}let w={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=N=>Math.min(.62+.205*N,1.6+.051*N),T=N=>Math.min(.95,.59+.055*N),E=5.4,_=(n+s)*.997,u=64,x=.17,M=-.27,b=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function A(N,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},w,N),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:x,b:2,g:!0},R:{z:M,b:22,g:!0}}}}function R(N,z){let B=b[0],$=b[1],Y=f(z),J=c(B.px,$.px,Y);N.on=!1,N.set=Y,N.f.L.z=x-J,N.f.R.z=M-J,N.slope=0,N.load=1,N.f.L.b=c(B.bL,$.bL,Y),N.f.R.b=c(B.bR,$.bR,Y),N.px=J*N.size}function P(N){N.on=!0,N.t=0,N.ph=.5,N.acc=.9,N.f.L.g=!0,N.f.R.g=!1,N.f.L.len=N.f.L.z+.5,N.f.L.z0=N.f.L.z,N.f.R.u0=.5,N.f.L.b0=null}let D=(N,z,B,$)=>4+1.55*Math.max(0,N-5.5)+Math.atan(z/l)/t+Math.atan(.0049*B*Math.abs(B)/l)/t+$*($>0?26:17),O=N=>-.05-.27*Math.max(0,N.acc)+.16*Math.max(0,-N.acc)+(N.CL||T(N.v))*.47,V=N=>f(Math.max(0,N.acc)/.5),F=3.9;function H(N,z,B){let $=Math.max(0,z.v)/N.size;N.t+=B,N.v=$,N.acc+=(m((z.a||0)/E,-.6,1)-N.acc)*(1-Math.exp(-B/.1)),N.slope+=((z.slope||0)-N.slope)*(1-Math.exp(-B/.15)),N.tired=z.tired||0;let Y=N.slope;N.SL=c(S($),Math.min(S($),Math.max(.6,$/F)),N.on?V(N):0)*N.st.len*(1-.6*Y)*(1-.22*m((Math.abs(z.bend||0)-.35)/.65,0,1)),N.CL=T($)*(1+1.2*Y)*(1+.1*N.tired),N.sd=m(N.CL/(2*N.SL),.12,.42);let J=$*B,tt=N.ph;N.hit="";let ht=z.hop;if(N.pre=0,N.leap){let lt=N.leap;N.sd=lt.c2/2,N.ph+=B*(1-lt.c2)/2/lt.tf,Math.floor(N.ph*2)>lt.n&&(N.leap=null,N.abs=1,N.absT=lt.tf)}else{let lt=m(N.sd*2,.05,.98),pt=p(N.ph*2);if(N.abs&&pt>lt&&(N.abs=0),ht&&ht.id!==N.did&&N.on){let ft=ht.d/N.size,it=p(lt-pt),Mt=Math.max(0,Math.round(ft/N.SL-it)),It=(it+Mt)*N.SL;It>.12&&(N.SL*=m(ft/It,.84,1.18)),Mt===0&&pt<lt&&(N.pre=1,N.preT=ht.tf)}N.ph+=J/(2*N.SL);let mt=p(N.ph*2);N.pre&&mt>=lt&&(N.leap={tf:ht.tf,c2:lt,n:Math.floor(N.ph*2)},N.did=ht.id,N.pre=0)}for(let lt of["R","L"]){let pt=lt==="R"?0:.5,mt=p(N.ph+pt),ft=p(tt+pt),it=N.f[lt];mt<ft&&(it.g=!0,it.out=!1,it.z=O(N),it.z0=it.z,it.len=N.CL,N.hit=lt==="R"?"right":"left",N.n++),it.g&&(it.z-=J,it.s=m((it.z0-it.z)/it.len,0,1),(it.out||it.z<=it.z0-it.len||mt>=Math.max(N.sd,.44))&&(it.g=!1,it.u0=Math.min(mt,.6)))}}let W=(N,z)=>(z*15+4*(1-f(N/.25)))*(1-f((N-.3)/.2))+(58+8*z)*Math.pow(f((N-.34)/.86),1.05);function I(N,z,B,$,Y){let J=Math.atan(Y||0);$-=N*(Y||0);let tt,ht,lt,pt;do tt=z*t-J,ht=N-o*Math.cos(tt)+a*Math.sin(tt)-B,lt=$-(o*Math.sin(tt)+a*Math.cos(tt)+.004),pt=Math.hypot(ht,lt),z+=.4;while(pt>_&&ht<0&&z<u);let mt=pt>_;return pt=m(pt,.3,_),{th:(Math.atan2(ht,lt)+Math.acos(m((n*n+pt*pt-s*s)/(2*n*pt),-1,1)))/t,out:mt,kn:180-Math.acos(m((n*n+s*s-pt*pt)/(2*n*s),-1,1))/t,b:tt}}function q(N,z){z=z||{};let B=N.st,$=N.v,Y=Math.max(0,N.acc),J=Math.max(0,-N.acc),tt=z.tired||0,ht=N.on&&z.dig||0,lt=ht*(1-tt*.28),pt=V(N),mt=N.on?f((ht-.62)/.34)*(1-tt*.25)*(1-.6*pt):0,ft=z.br||0,it=N.slope,Mt=N.sd,It=m($/6.5,0,1.1),Ct=p(N.ph),jt=b[0],Ht=b[1],ye=B.rd||{},pe=Dt=>c(jt[Dt],Ht[Dt]+(ye[Dt]||0),N.set),me=N.on?f(N.t/.42):0,Z=Math.cos(e*2*Ct),oe=N.on?m(.35+$/4,0,1):0,qt=D($*N.size,N.acc*E*N.size,z.wind==null?$*N.size:z.wind,it)+B.lean+15*pt+2.2*Z*It,Yt=qt*.93-3*Z*It+tt*4+lt*1.5-ft*2.2,_t=Math.min(qt*.42,22)-4+tt*2.5*(1+Math.sin(e*2*Ct)*.8)-ft*1.5*(ht+tt)+B.head,ge=.17*oe*B.twist*Math.cos(e*(Ct-.8))*(1+Y*.5+lt*.2),Bt=-ge*(1.75+.95*lt+.45*mt+.4*tt),zt=N.SL/Math.max(1.2,$),U=p(Ct*2),C=m(Mt*2,.05,.98),j=zt*C,dt=N.leap?N.leap.tf:zt-j,ot=N.leap?Math.sin(Math.PI*m((U-C)/(1-C),0,1)):0,yt=l*dt/2,vt=.835-.085*Y-.012*tt,rt=(U-C)/(1-C)*dt,at=Dt=>Math.min(.1,l*Dt/2*j/Math.PI*1.1),xt=Math.min(.05,yt*j/Math.PI*1.25+.006)*B.bounce*(1+tt*.3),Pt=f(U/C),G=N.pre?c(xt,Math.max(xt,at(N.preT)),Pt):N.abs?c(Math.max(xt,at(N.absT)),xt,Pt):xt,st=Math.sin(Math.PI*m(U/C,0,1));N.load=N.on?U<C?1+G*Math.pow(Math.PI/j,2)/l*st:0:1;let ut=U<C?vt-G*st:vt+(yt*rt-l*rt*rt/2)*(N.leap?1:B.bounce);qt+=3*ot,Yt-=2*ot,me<1&&(qt=c(pe("sp"),qt,me),Yt=c(pe("ch"),Yt,me),_t=c(pe("hd"),_t,me),ge=c(pe("pt"),ge,me),Bt=c(pe("tw"),Bt,me),ut=c(pe("Y"),ut,me));let gt=U<C?Math.sin(Math.PI*U/C):0,wt=Ct<.5?-1:1,Tt=wt*(.022*gt*It+.03*tt*Math.sin(Math.PI*U))*me,Vt=wt*.07*gt*It*me,ct={w:-1,hy:0,ph:Ct,amp:1,roll:0,pt:ge,tw:Bt,pdrop:Vt,px:N.on?0:N.px||0},Zt=(Dt,se)=>[Dt,-Math.cos(se),Math.sin(se)],Ft=(25+5.6*Math.min($,7.6))*B.knee*(1-tt*.13)+Y*6+lt*(19-15*pt)+mt*9+it*90,At=(52+10*Math.min($,7.4))*B.kick*(1-tt*.07)-Y*24+lt*8+mt*6;for(let[Dt,se,en]of[["R",-1,0],["L",1,.5]]){let ce=N.f[Dt],Ci=p(Ct+en),qi=[Math.sin(se*.05),0,Math.cos(.05)],Yi=-.03*Math.sin(qt*t)-Math.sin(ge)*r*se,Zi=ut-.03*Math.cos(qt*t),Ue,an,on;ct["y"+Dt]=se*.05;let $i=Ce=>[qi[0]*Math.cos(Ce),-Math.sin(Ce),Math.cos(Ce)];if(ce.g){N.on&&(ce.b=N.n<1&&Dt==="L"?c(ce.b0=ce.b0==null?ce.b:ce.b0,62,f((ce.s||0)/.95)):W(ce.s||0,Y)+60*it*(1-f((ce.s||0)/.3)));let Ce=I(ce.z,ce.b,Yi,Zi,it);Ue=Ce.th,an=Ce.kn,on=$i(Ce.b),ce.th=Ue,ce.kn=an,ce.ba=Ce.b,ce.out=Ce.out&&N.on&&ce.z<0,ct["e"+Dt]=[qi[0],it-.02,1],ct["p"+Dt]=m(Ce.b/1.1,0,1)}else{let Ce=ce.u=m((Ci-(ce.u0||0))/(1-(ce.u0||0)),0,1),L=.17*oe*B.twist*Math.cos(e*(en-.8+(se<0,0)))*(1+Y*.5),X=I(O(N),W(0,Y)+60*it,-.03*Math.sin(qt*t)-Math.sin(L)*r*se,vt-.03,it),nt={th:ce.th,kn:ce.kn};if(nt.th==null){let $t=I(ce.z,ce.b,Yi,Zi,it);nt.th=ce.th=$t.th,nt.kn=ce.kn=$t.kn}let Q=Math.max(Ft,X.th+8),et=Math.max(At,nt.kn+10);Ue=y([[-.1,nt.th+7],[0,nt.th],[.1,nt.th+1-6*mt],[.3,c(nt.th,Q,.36-.05*mt)],[.55,Q*.94],[.68,Q],[.84,c(Q,X.th,.45)],[1,X.th],[1.1,X.th-9]],Ce),an=y([[-.1,nt.kn-4],[0,nt.kn],[.14,c(nt.kn,et,.6-.12*mt)],[.36,et],[.56,et*.9],[.76,c(et,X.kn,.55)],[.92,Math.max(9,c(et,X.kn,.97))],[1,X.kn],[1.1,X.kn+6]],Ce),ot&&(Ci>.5?(Ue+=20*ot,an=Math.max(8,an-6*ot)):(Ue-=9*ot,an+=16*ot));let St=ce.ba==null?ce.b*t:ce.ba,Lt=X.b,bt=.045*Math.sin(Math.PI*m(Ce,0,1)),Et=0,Ot,kt;do{let $t=(Ue-an)*t,Nt=$t+(88-36*Math.exp(-Ce*9))*t;on=g(g([qi[0]*.8,-Math.cos(Nt),Math.sin(Nt)],$i(St),1-f(Ce/.22)),$i(Lt),f((Ce-.66)/.34)),kt=g([qi[0],it-.02,1],on,f(Ce/.16));let Jt=Zi-n*Math.cos(Ue*t)-s*Math.cos($t),Se=Math.hypot(on[0],on[2]),ue=-a*Se*(on[2]<0?-1:1);Ot=Math.min(Jt+ue-h*on[1],Jt+ue+o*on[1],Jt+ue+o*on[1]+d*kt[1])-bt-it*(Yi+n*Math.sin(Ue*t)+s*Math.sin($t)),Ot<0&&(Ue+=Math.min(3,-Ot*90),an+=Math.min(6,-Ot*180))}while(Ot<-.001&&++Et<14);ct["p"+Dt]=.2,ct["e"+Dt]=kt}ct["d"+Dt]=on,ct["t"+Dt]=Zt(-se*.05+se*.03*tt,Ue*t),ct["s"+Dt]=Zt(-se*.015,(Ue-an)*t);let li=Math.cos(e*(Ci-.29)),mn=li*(1+.3*lt*(1-li*li)),Ii=-se*(z.bend||0),Pi=(14+26*It+Y*15+lt*25+mt*12)*B.arm*(1-tt*.16)*(Ii>0?1+.22*Ii:1+.32*Ii),Ns=k(N,Dt),qn=-13-27*pt+Pi*(1-.24*pt)*mn+(mn>0?3:0)-4*lt,Ki=93+B.elbow+(11+24*lt)*Math.max(0,mn)+11*Math.min(0,mn)-14*Math.exp(-Math.pow((mn+.1)/.35,2))-tt*6-lt*10*Math.max(0,-mn),Us=.16+.12*Math.max(0,-mn)+tt*.16+B.out+.12*Math.max(0,Ii)+.2*ot,Ji=N.on?f(N.t/.3):0;qn=c(Ns[0],qn,Ji),Us=c(Ns[1],Us,Ji),Ki=c(Ns[2],Ki,Ji);let Cr=(qn+Ki)*t;qn*=t,ct["a"+Dt]=[se*Us,-Math.cos(qn),Math.sin(qn)],ct["f"+Dt]=[-se*c(.05,.42,m(.5+mn*.5,0,1))*c(.3,1,Ji),-Math.cos(Cr),Math.sin(Cr)],ct["g"+Dt]=mn*.03*It}return ct.br=ft*.9+tt*.7+ht*.25,ct.lo=-ut,ct.sp=[Tt,Math.cos(qt*t),Math.sin(qt*t)],ct.ch=[-Tt*.7+(z.turn||0),Math.cos(Yt*t),Math.sin(Yt*t)],ct.hd=[Tt*.3+Math.sin(e*Ct)*(.03*tt+.05*tt*ht),Math.cos(_t*t),Math.sin(_t*t)],ct}let k=(N,z)=>b[0].arm["a"+z].map((B,$)=>c(B,b[1].arm["a"+z][$]+(N.st.rd&&$!==1?$?N.st.rd.el||0:(z==="L"?-1:1)*(N.st.rd.arm||0):0),N.set));i.LightStride={create:A,stand:R,go:P,step:H,pose:q,STYLE:w,AMAX:E,stepLen:S,contact:T,lean:D},typeof Yo<"u"&&Yo.exports&&(Yo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var fd=Pr((w1,Zo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,l=.052,h=(n+s)*.999,d=.62,m=(x,M,b)=>Math.max(M,Math.min(b,x)),c=(x,M,b)=>x+(M-x)*b,f=x=>(x=m(x,0,1),x*x*(3-2*x)),p=x=>(x%1+1)%1;function v(x,M){let b=0;for(;b<x.length-2&&x[b+1][0]<=M;)b++;let A=x[b],R=x[b+1],P=x[b-1]||[2*A[0]-R[0],A[1]],D=x[b+2]||[2*R[0]-A[0],R[1]],O=R[0]-A[0],V=m((M-A[0])/O,0,1),F=(R[1]-P[1])/(R[0]-P[0])*O,H=(D[1]-A[1])/(D[0]-A[0])*O,W=V*V,I=W*V;return(2*I-3*W+1)*A[1]+(I-2*W+V)*F+(-2*I+3*W)*R[1]+(I-W)*H}let g={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},y=x=>.36+.24*x,w=(x,M)=>({ph:.1,k:0,v:0,SL:.6,size:M||1,st:Object.assign({},g,x),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(x,M,b,A){M=Math.max(0,M)/x.size,x.v=M,x.k+=((M>.12?1:0)-x.k)*(1-Math.exp(-b/.22)),x.slope+=((A||0)-x.slope)*(1-Math.exp(-b/.3)),x.SL=y(M)*x.st.len*(1-.5*Math.abs(x.slope));let R=x.ph;x.ph+=M*b/(2*x.SL),x.hit="";for(let[P,D]of[["right",0],["left",.5]])p(x.ph+D)<p(R+D)&&(x.hit=P)}let T=x=>x<.09?-17*(1-f(x/.09)):x<.36?0:52*Math.pow(f((x-.36)/.36),1.15);function E(x,M){let b=M*t;return b<0?[x-l+l*Math.cos(b)+a*Math.sin(b),a*Math.cos(b)-l*Math.sin(b)]:[x+o-o*Math.cos(b)+a*Math.sin(b),o*Math.sin(b)+a*Math.cos(b)]}function _(x,M,b,A){let R=x-b,P=A-M,D=Math.hypot(R,P);return D=m(D,.3,h),{th:(Math.atan2(R,P)+Math.acos(m((n*n+D*D-s*s)/(2*n*D),-1,1)))/t,kn:180-Math.acos(m((n*n+s*s-D*D)/(2*n*s),-1,1))/t}}function u(x,M){let b=x.st,A=x.k,R=p(x.ph),P=2*x.SL,D=x.slope,O=Math.cos(e*R),V=M||0,F=c(.862,.853+.021*b.bounce*Math.cos(e*2*(R-.31))-Math.max(0,D)*.05,A),H=.085*b.twist*A*Math.cos(e*(R-.98)),W=-H*.9,I=b.sp+2.2*A+D*40,q=I*.6-1.2*V,k=-.017*A*Math.sin(e*(R+0)),N=.05*A*Math.sin(e*(R-.04)),z={w:-1,hy:0,ph:R,amp:1,roll:0,pt:H,tw:W,pdrop:-N,px:0},B=(tt,ht)=>[tt,-Math.cos(ht),Math.sin(ht)],$=F-.03,Y=.5*d*P*.98;x.load=1;for(let[tt,ht,lt]of[["R",-1,0],["L",1,.5]]){let pt=p(R+lt),mt=-Math.sin(H)*r*ht-.03*Math.sin(I*t),ft=x.f[tt],it,Mt,It,Ct=Z=>{let oe=T(Z),qt=E(Y-Z*P-.035,oe),Yt=D*qt[0];return Object.assign(_(qt[0],qt[1]+Yt,mt,$),{b:oe})};if(ft.g=pt<d,pt<d){let Z=Ct(pt);it=Z.th,Mt=Z.kn,It=Z.b,ft.s=pt/d}else{let Z=(pt-d)/(1-d),oe=Ct(d),qt=Ct(d-.03),Yt=Ct(0),_t=E(Y-.035,-17),ge=(oe.kn-qt.kn)/.03*(1-d),Bt=(oe.th-qt.th)/.03*(1-d),zt=Math.max(60,oe.kn+14)+Math.max(0,D)*90;Mt=v([[-.12,oe.kn-ge*.12],[0,oe.kn],[.32,zt],[.55,zt*.78],[.8,c(zt,Yt.kn,.72)],[1,Yt.kn],[1.1,Yt.kn+2]],Z),it=v([[-.12,oe.th-Bt*.12],[0,oe.th],[.32,c(oe.th,Yt.th+6,.62)],[.62,Yt.th+6+Math.max(0,D)*60],[.85,Yt.th+3],[1,Yt.th],[1.1,Yt.th-2]],Z),It=c(c(oe.b,4,f(Z/.5)),-17,f((Z-.45)/.5)),ft.s=1,ft.u=Z}let jt=_(-.02+ht*.012,a,mt,$);it=c(jt.th,it,A),Mt=c(jt.kn,Mt,A),It=c(0,It,A);let Ht=It*t-Math.atan(D)*(pt<d?1:.5);z["t"+tt]=B(ht*c(.03,-.045,A)-k*.4,it*t),z["s"+tt]=B(ht*-.012*A-k*.4,(it-Mt)*t),z["d"+tt]=[Math.sin(ht*.09)*Math.cos(Ht),-Math.sin(Ht),Math.cos(Ht)];{let Z=pt<d?1-f((It-2)/-6):1-f((pt-d)/.12),oe=z["d"+tt];z["e"+tt]=[c(oe[0],ht*.09,Z),c(oe[1],D,Z),c(oe[2],1,Z)]}z["p"+tt]=0,z["y"+tt]=ht*.09;let ye=Math.cos(e*(pt-.52)),pe=(ye>0?17:21)*ye*b.arm*A-3,me=14+b.elbow+(ye>0?17:5)*ye*A*b.arm+3;z["a"+tt]=[ht*(.15+b.out),-Math.cos(pe*t),Math.sin(pe*t)],z["f"+tt]=[ht*-.02,-Math.cos((pe+me)*t),Math.sin((pe+me)*t)],z["g"+tt]=.01*ye*A}z.br=V*.35,z.lo=-F,z.sp=[k,Math.cos(I*t),Math.sin(I*t)],z.ch=[-k*.9,Math.cos(q*t),Math.sin(q*t)];let J=b.hd+1.2*A*Math.cos(e*2*(R-.1));return z.hd=[k*.3,Math.cos(J*t),Math.sin(J*t)],z}i.LightGait={create:w,step:S,pose:u,stepLen:y,SD:d},typeof Zo<"u"&&Zo.exports&&(Zo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Wh=0,Ol=1,Xh=2;var or=1,qh=2,Ms=3,vi=0,Le=1,ze=2,Vi=0,Ss=1,Bl=2,zl=3,kl=4,Ha=5;var Gi=100,Yh=101,Zh=102,$h=103,Kh=104,Wa=200,Xa=201,Jh=202,jh=203,Vl=204,Gl=205,qa=206,Ya=207,Qh=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,la=0,ca=1,ha=2,ds=3,ua=4,da=5,fs=6,fa=7,Hl=0,au=1,ou=2,kn=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,$l=6,Kl=7;var Jl=300,ei=301,Mi=302,lr=303,cr=304,pa=1e3,Fn=1001,ma=1002,we=1003,Za=1004;var jl=1005;var tn=1006,lu=1007;var ni=1008;var dn=1009,Ql=1010,tc=1011,bs=1012,$a=1013,En=1014,_n=1015,Rn=1016,Ka=1017,Ja=1018,Hi=1020,ec=35902,nc=35899,ic=1021,sc=1022,Cn=1023,Bn=1026,Vn=1027,rc=1028,ja=1029,Si=1030,Qa=1031;var to=1033,hr=33776,ur=33777,dr=33778,fr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,pr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,_o=37814,yo=37815,vo=37816,Mo=37817,So=37818,bo=37819,wo=37820,To=37821,Ao=36492,Eo=36494,Ro=36495,Co=36283,Io=36284,mr=36285,Po=36286;var Vs=2300,ga=2301,aa=2302,Pl=2303,Ll=2400,Dl=2401,Nl=2402;var cu=3200;var ac=0,hu=1,In="",je="srgb",Gs="srgb-linear",Hs="linear",de="srgb";var oa=7680;var uu=519,du=512,fu=513,pu=514,oc=515,mu=516,gu=517,lc=518,cc=519,xu=35044,hc=35048;var uc="300 es",xn=2e3,Ws=2001;function df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ff.Float16Array=Float16Array);function pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _u(){let i=Xs("canvas");return i.style.display="block",i}var gh={},ps=null;function dc(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=yu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=yu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function On(...i){let t=i.join(" ");t in gh||(gh[t]=!0,Gt(...i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mu={[la]:la,[ha]:fs,[ua]:ua,[ds]:da,[ca]:ca,[fs]:ha,[fa]:fa,[da]:ds},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,xa=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function mf(i,t){return(i%t+t)%t}function ll(i,t,e){return(1-e)*i+e*t}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var ee=_c,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],d=n[s+2],m=n[s+3],c=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(m!==v||l!==c||h!==f||d!==p){let g=l*c+h*f+d*p+m*v;g<0&&(c=-c,f=-f,p=-p,v=-v,g=-g);let y=1-o;if(g<.9995){let w=Math.acos(g),S=Math.sin(w);y=Math.sin(y*w)/S,o=Math.sin(o*w)/S,l=l*y+c*o,h=h*y+f*o,d=d*y+p*o,m=m*y+v*o}else{l=l*y+c*o,h=h*y+f*o,d=d*y+p*o,m=m*y+v*o;let w=1/Math.sqrt(l*l+h*h+d*d+m*m);l*=w,h*=w,d*=w,m*=w}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],d=n[s+3],m=r[a],c=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+d*m+l*f-h*c,t[e+1]=l*p+d*c+h*m-o*f,t[e+2]=h*p+d*f+o*c-l*m,t[e+3]=d*p-o*m-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),d=o(s/2),m=o(r/2),c=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=c*d*m+h*f*p,this._y=h*f*m-c*d*p,this._z=h*d*p+c*f*m,this._w=h*d*m-c*f*p;break;case"YXZ":this._x=c*d*m+h*f*p,this._y=h*f*m-c*d*p,this._z=h*d*p-c*f*m,this._w=h*d*m+c*f*p;break;case"ZXY":this._x=c*d*m-h*f*p,this._y=h*f*m+c*d*p,this._z=h*d*p+c*f*m,this._w=h*d*m-c*f*p;break;case"ZYX":this._x=c*d*m-h*f*p,this._y=h*f*m+c*d*p,this._z=h*d*p-c*f*m,this._w=h*d*m+c*f*p;break;case"YZX":this._x=c*d*m+h*f*p,this._y=h*f*m+c*d*p,this._z=h*d*p-c*f*m,this._w=h*d*m-c*f*p;break;case"XZY":this._x=c*d*m-h*f*p,this._y=h*f*m-c*d*p,this._z=h*d*p+c*f*m,this._w=h*d*m+c*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],d=e[6],m=e[10],c=n+o+m;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+s*h-r*l,this._y=s*d+a*l+r*o-n*h,this._z=r*d+a*h+n*l-s*o,this._w=a*d-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);l=Math.sin(l*h)/d,e=Math.sin(e*h)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),d=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*h+a*m-o*d,this.y=n+l*d+o*h-r*m,this.z=s+l*m+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var K=yc,cl=new K,xh=new nn,vc=class vc{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],d=n[4],m=n[7],c=n[2],f=n[5],p=n[8],v=s[0],g=s[3],y=s[6],w=s[1],S=s[4],T=s[7],E=s[2],_=s[5],u=s[8];return r[0]=a*v+o*w+l*E,r[3]=a*g+o*S+l*_,r[6]=a*y+o*T+l*u,r[1]=h*v+d*w+m*E,r[4]=h*g+d*S+m*_,r[7]=h*y+d*T+m*u,r[2]=c*v+f*w+p*E,r[5]=c*g+f*S+p*_,r[8]=c*y+f*T+p*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],m=d*a-o*h,c=o*l-d*r,f=h*r-a*l,p=e*m+n*c+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=m*v,t[1]=(s*h-d*n)*v,t[2]=(o*n-s*a)*v,t[3]=c*v,t[4]=(d*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var Xt=vc,hl=new Xt,_h=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:de,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ne=_f();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=Xs("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yf=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var vf=0,dl=new K,$e=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=tn,a=ni,o=Cn,l=dn,h=i.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=gr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Jl;$e.DEFAULT_ANISOTROPY=1;var Mc=class Mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],d=l[4],m=l[8],c=l[1],f=l[5],p=l[9],v=l[2],g=l[6],y=l[10];if(Math.abs(d-c)<.01&&Math.abs(m-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+c)<.1&&Math.abs(m+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,T=(f+1)/2,E=(y+1)/2,_=(d+c)/4,u=(m+v)/4,x=(p+g)/4;return S>T&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=u/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=_/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=u/r,s=x/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-p)*(g-p)+(m-v)*(m-v)+(c-d)*(c-d));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(m-v)/w,this.z=(c-d)/w,this.w=Math.acos((h+f+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mc.prototype.isVector4=!0;var re=Mc,ya=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,a,o,l,h,d,m,c,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,d,m,c,f,p,v,g)}set(t,e,n,s,r,a,o,l,h,d,m,c,f,p,v,g){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=l,y[2]=h,y[6]=d,y[10]=m,y[14]=c,y[3]=f,y[7]=p,y[11]=v,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let c=a*d,f=a*m,p=o*d,v=o*m;e[0]=l*d,e[4]=-l*m,e[8]=h,e[1]=f+p*h,e[5]=c-v*h,e[9]=-o*l,e[2]=v-c*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*d,f=l*m,p=h*d,v=h*m;e[0]=c+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=f*o-p,e[6]=v+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*d,f=l*m,p=h*d,v=h*m;e[0]=c-v*o,e[4]=-a*m,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*d,e[9]=v-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*d,f=a*m,p=o*d,v=o*m;e[0]=l*d,e[4]=p*h-f,e[8]=c*h+v,e[1]=l*m,e[5]=v*h+c,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*d,e[4]=v-c*m,e[8]=p*m+f,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=f*m+p,e[10]=c-v*m}else if(t.order==="XZY"){let c=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*d,e[4]=-m,e[8]=h*d,e[1]=c*m+v,e[5]=a*d,e[9]=f*m-p,e[2]=p*m-f,e[6]=o*d,e[10]=v*m+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,Sf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),hi.crossVectors(n,ln),hi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),hi.crossVectors(n,ln)),hi.normalize(),Dr.crossVectors(ln,hi),s[0]=hi.x,s[4]=Dr.x,s[8]=ln.x,s[1]=hi.y,s[5]=Dr.y,s[9]=ln.y,s[2]=hi.z,s[6]=Dr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],d=n[1],m=n[5],c=n[9],f=n[13],p=n[2],v=n[6],g=n[10],y=n[14],w=n[3],S=n[7],T=n[11],E=n[15],_=s[0],u=s[4],x=s[8],M=s[12],b=s[1],A=s[5],R=s[9],P=s[13],D=s[2],O=s[6],V=s[10],F=s[14],H=s[3],W=s[7],I=s[11],q=s[15];return r[0]=a*_+o*b+l*D+h*H,r[4]=a*u+o*A+l*O+h*W,r[8]=a*x+o*R+l*V+h*I,r[12]=a*M+o*P+l*F+h*q,r[1]=d*_+m*b+c*D+f*H,r[5]=d*u+m*A+c*O+f*W,r[9]=d*x+m*R+c*V+f*I,r[13]=d*M+m*P+c*F+f*q,r[2]=p*_+v*b+g*D+y*H,r[6]=p*u+v*A+g*O+y*W,r[10]=p*x+v*R+g*V+y*I,r[14]=p*M+v*P+g*F+y*q,r[3]=w*_+S*b+T*D+E*H,r[7]=w*u+S*A+T*O+E*W,r[11]=w*x+S*R+T*V+E*I,r[15]=w*M+S*P+T*F+E*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],d=t[2],m=t[6],c=t[10],f=t[14],p=t[3],v=t[7],g=t[11],y=t[15],w=l*f-h*c,S=o*f-h*m,T=o*c-l*m,E=a*f-h*d,_=a*c-l*d,u=a*m-o*d;return e*(v*w-g*S+y*T)-n*(p*w-g*E+y*_)+s*(p*S-v*E+y*u)-r*(p*T-v*_+g*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],d=t[10];return e*(a*d-o*h)-n*(r*d-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],d=t[8],m=t[9],c=t[10],f=t[11],p=t[12],v=t[13],g=t[14],y=t[15],w=e*o-n*a,S=e*l-s*a,T=e*h-r*a,E=n*l-s*o,_=n*h-r*o,u=s*h-r*l,x=d*v-m*p,M=d*g-c*p,b=d*y-f*p,A=m*g-c*v,R=m*y-f*v,P=c*y-f*g,D=w*P-S*R+T*A+E*b-_*M+u*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(o*P-l*R+h*A)*O,t[1]=(s*R-n*P-r*A)*O,t[2]=(v*u-g*_+y*E)*O,t[3]=(c*_-m*u-f*E)*O,t[4]=(l*b-a*P-h*M)*O,t[5]=(e*P-s*b+r*M)*O,t[6]=(g*T-p*u-y*S)*O,t[7]=(d*u-c*T+f*S)*O,t[8]=(a*R-o*b+h*x)*O,t[9]=(n*b-e*R-r*x)*O,t[10]=(p*_-v*T+y*w)*O,t[11]=(m*T-d*_-f*w)*O,t[12]=(o*M-a*A-l*x)*O,t[13]=(e*A-n*M+s*x)*O,t[14]=(v*S-p*E-g*w)*O,t[15]=(d*E-m*S+c*w)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,d*o+n,d*l-s*a,0,h*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,d=a+a,m=o+o,c=r*h,f=r*d,p=r*m,v=a*d,g=a*m,y=o*m,w=l*h,S=l*d,T=l*m,E=n.x,_=n.y,u=n.z;return s[0]=(1-(v+y))*E,s[1]=(f+T)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(f-T)*_,s[5]=(1-(c+y))*_,s[6]=(g+w)*_,s[7]=0,s[8]=(p+S)*u,s[9]=(g-w)*u,s[10]=(1-(c+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),l=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let h=1/a,d=1/o,m=1/l;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=m,Sn.elements[9]*=m,Sn.elements[10]*=m,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=xn,l=!1){let h=this.elements,d=2*r/(e-t),m=2*r/(n-s),c=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===xn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ws)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=m,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=xn,l=!1){let h=this.elements,d=2/(e-t),m=2/(n-s),c=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===xn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ws)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=m,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var fe=Ga,Qi=new K,Sn=new fe,Mf=new K(0,0,0),Sf=new K(1,1,1),hi=new K,Dr=new K,ln=new K,vh=new fe,Mh=new nn,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],d=s[9],m=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,Sh=new K,ts=new nn,Yn=new fe,Nr=new K,Fs=new K,wf=new K,Tf=new nn,bh=new K(1,0,0),wh=new K(0,1,0),Th=new K(0,0,1),Ah={type:"added"},Af={type:"removed"},es={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,sn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new pi,n=new nn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Fs,Nr,this.up):Yn.lookAt(Nr,Fs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),es.child=t,this.dispatchEvent(es),es.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),d=a(t.images),m=a(t.shapes),c=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=t}};sn.DEFAULT_UP=new K(0,1,0);var He=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),y=this._getHandJoint(h,v);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let d=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],c=d.position.distanceTo(m.position),f=.02,p=.005;h.inputState.pinching&&c>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=mf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ne.workingToColorSpace(Ze.copy(this),t),Math.round(ie(Ze.r*255,0,255))*65536+Math.round(ie(Ze.g*255,0,255))*256+Math.round(ie(Ze.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,d=(o+a)/2;if(o===a)l=0,h=0;else{let m=a-o;switch(h=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=je){ne.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(Ni),bn.s===0&&(bn.h=Ni.h),Ni.s===0&&(Ni.h=bn.h);let n=ll(bn.h,Ni.h,e),s=ll(bn.s,Ni.s,e),r=ll(bn.l,Ni.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Qt;Qt.NAMES=Su;var Zs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wn=new K,Zn=new K,xl=new K,$n=new K,ns=new K,is=new K,Eh=new K,_l=new K,yl=new K,vl=new K,Ml=new re,Sl=new re,bl=new re,$s=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Zn.subVectors(n,e),xl.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(Zn),l=wn.dot(xl),h=Zn.dot(Zn),d=Zn.dot(xl),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let c=1/m,f=(h*l-o*d)*c,p=(a*d-o*l)*c;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Zn.subVectors(t,e),wn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),_l.subVectors(t,n);let l=ns.dot(_l),h=is.dot(_l);if(l<=0&&h<=0)return e.copy(n);yl.subVectors(t,s);let d=ns.dot(yl),m=is.dot(yl);if(d>=0&&m<=d)return e.copy(s);let c=l*m-d*h;if(c<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(ns,a);vl.subVectors(t,r);let f=ns.dot(vl),p=is.dot(vl);if(p>=0&&f<=p)return e.copy(r);let v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(is,o);let g=d*p-f*m;if(g<=0&&m-d>=0&&f-p>=0)return Eh.subVectors(r,s),o=(m-d)/(m-d+(f-p)),e.copy(s).addScaledVector(Eh,o);let y=1/(g+v+c);return a=v*y,o=c*y,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Os),Fr.subVectors(this.max,Os),ss.subVectors(t.a,Os),rs.subVectors(t.b,Os),as.subVectors(t.c,Os),!wl(Rf,ss,rs,as,Fr)))return!1;ui.subVectors(rs,ss),di.subVectors(as,rs),Ui.subVectors(ss,as);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return wl(e,ss,rs,as,Fr)?(Or.crossVectors(ui,di),e=[Or.x,Or.y,Or.z],wl(e,ss,rs,as,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new K,new K,new K,new K,new K,new K,new K,new K],Tn=new K,Ur=new mi,ss=new K,rs=new K,as=new K,ui=new K,di=new K,Ui=new K,Os=new K,Fr=new K,Or=new K,Fi=new K,Rf=[1,0,0,0,1,0,0,0,1];function wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),h=e.dot(Fi),d=n.dot(Fi);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var Pe=new K,Br=new ee,Cf=0,Oe=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xf(t,this.array)}};var Ks=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=new mi,Bs=new K,Tl=new K,zi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Tl)),this.expandByPoint(Bs.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pf=0,gn=new fe,Al=new sn,os=new K,cn=new mi,zs=new mi,Nn=new K,zr=new K,kr=new K,We=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?Js:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,cn.min),kr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(cn.min,zs.min),kr.addVectors(cn.max,zs.max),cn.expandByPoint(zr),cn.expandByPoint(kr)):(cn.expandByPoint(zs.min),cn.expandByPoint(zs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Nn.fromBufferAttribute(o,h),l&&(os.fromBufferAttribute(t,h),Nn.add(os)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new K,l[M]=new K;let d=new K,m=new K,c=new K,f=new ee,p=new ee,v=new ee,g=new K,y=new K;function w(M,b,A){h[M]=h[b]=h[A]=1,d.fromBufferAttribute(n,M),m.fromBufferAttribute(n,b),c.fromBufferAttribute(n,A),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,A),m.sub(d),c.sub(d),p.sub(f),v.sub(f);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(m).multiplyScalar(v.y).addScaledVector(c,-p.y).multiplyScalar(R),y.copy(c).multiplyScalar(p.x).addScaledVector(m,-v.x).multiplyScalar(R),o[M].add(g),o[b].add(g),o[A].add(g),l[M].add(y),l[b].add(y),l[A].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let M=0,b=S.length;M<b;++M){let A=S[M],R=A.start,P=A.count;for(let D=R,O=Math.min(t.count,R+P);D<O;D+=3)w(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new K,E=new K,_=new K,u=new K;function x(M){_.fromBufferAttribute(s,M),u.copy(_);let b=o[M];T.copy(b),T.sub(_.multiplyScalar(_.dot(b))).normalize(),T.lengthSq()===0&&(Math.abs(u.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(u,T).normalize()),E.crossVectors(u,b);let R=E.dot(l[M])<0?-1:1;a.setXYZW(M,T.x,T.y,T.z,R)}for(let M=0,b=n.count;M<b;++M)h[M]&&x(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,h=new K,d=new K,m=new K;if(t)for(let c=0,f=t.count;c<f;c+=3){let p=t.getX(c+0),v=t.getX(c+1),g=t.getX(c+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(d),l.add(d),h.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(o,l){let h=o.array,d=o.itemSize,m=o.normalized,c=new h.constructor(l.length*d),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*d;for(let y=0;y<d;y++)c[p++]=h[f++]}return new Oe(c,d,m)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let d=0,m=h.length;d<m;d++){let c=h[d],f=t(c,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let m=0,c=h.length;m<c;m++){let f=h[m];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],m=r[h];for(let c=0,f=m.length;c<f;c++)d.push(m[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new K,Lf=new K,Df=new Xt,An=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=El.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Df.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nf=0,gi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Ss,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new K,Rl=new K,Vr=new K,Gr=new K,js=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),l=-Gr.dot(Vr),h=Gr.lengthSq(),d=Math.abs(1-a*a),m,c,f,p;if(d>0)if(m=a*l-o,c=a*o-l,p=r*d,m>=0)if(c>=-p)if(c<=p){let v=1/d;m*=v,c*=v,f=m*(m+a*c+2*o)+c*(a*m+c+2*l)+h}else c=r,m=Math.max(0,-(a*c+o)),f=-m*m+c*(c+2*l)+h;else c=-r,m=Math.max(0,-(a*c+o)),f=-m*m+c*(c+2*l)+h;else c<=-p?(m=Math.max(0,-(-a*r+o)),c=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+c*(c+2*l)+h):c<=p?(m=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+h):(m=Math.max(0,-(a*r+o)),c=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+c*(c+2*l)+h);else c=a>0?-r:r,m=Math.max(0,-(a*c+o)),f=-m*m+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Rl).addScaledVector(Vr,c),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),d>=0?(r=(t.min.y-c.y)*d,a=(t.max.y-c.y)*d):(r=(t.max.y-c.y)*d,a=(t.min.y-c.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-c.z)*m,l=(t.max.z-c.z)*m):(o=(t.max.z-c.z)*m,l=(t.min.z-c.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,d=o.z,m=t.x-a.x,c=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,y=n.x-a.x,w=n.y-a.y,S=n.z-a.z,T=Math.abs(l),E=Math.abs(h),_=Math.abs(d),u,x,M,b,A,R,P,D,O,V,F,H;if(T>=E&&T>=_?(M=l,R=m,O=p,H=y,l>=0?(u=h,x=d,b=c,A=f,P=v,D=g,V=w,F=S):(u=d,x=h,b=f,A=c,P=g,D=v,V=S,F=w)):E>=_?(M=h,R=c,O=v,H=w,h>=0?(u=d,x=l,b=f,A=m,P=g,D=p,V=S,F=y):(u=l,x=d,b=m,A=f,P=p,D=g,V=y,F=S)):(M=d,R=f,O=g,H=S,d>=0?(u=l,x=h,b=m,A=c,P=p,D=v,V=y,F=w):(u=h,x=l,b=c,A=m,P=v,D=p,V=w,F=y)),M===0)return null;let W=u/M,I=x/M,q=1/M,k=b-W*R,N=A-I*R,z=P-W*O,B=D-I*O,$=V-W*H,Y=F-I*H,J=$*B-Y*z,tt=k*Y-N*$,ht=z*N-B*k;if(s){if(J<0||tt<0||ht<0)return null}else if((J<0||tt<0||ht<0)&&(J>0||tt>0||ht>0))return null;let lt=J+tt+ht;if(lt===0)return null;let pt=q*(J*R+tt*O+ht*H);return(lt>0?pt<0:pt>0)?null:this.at(pt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ma=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rh=new fe,Oi=new js,Hr=new zi,Ch=new K,Wr=new K,Xr=new K,qr=new K,Ih=new K,Ph=new K,Lh=new K,Yr=new ee,Zr=new ee,$r=new ee,Cl=new re,Kr=new re,Dh=new K,Jr=new K,Ie=class extends sn{constructor(t=new We,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Kr.setScalar(0);for(let h=0,d=a.length;h<d;h++){let m=l[h];m!==0&&(Cl.fromBufferAttribute(a[h],e),o?Kr.addScaledVector(Cl,m):Kr.addScaledVector(Cl.sub(n),m))}n.add(Kr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Hr,Ch)===null||Oi.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,c=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){let g=c[p],y=a[g.materialIndex],w=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=w,E=S;T<E;T+=3){let _=o.getX(T),u=o.getX(T+1),x=o.getX(T+2);s=jr(this,y,t,n,h,d,m,_,u,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,y=v;g<y;g+=3){let w=o.getX(g),S=o.getX(g+1),T=o.getX(g+2);s=jr(this,a,t,n,h,d,m,w,S,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=c.length;p<v;p++){let g=c[p],y=a[g.materialIndex],w=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=w,E=S;T<E;T+=3){let _=T,u=T+1,x=T+2;s=jr(this,y,t,n,h,d,m,_,u,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,y=v;g<y;g+=3){let w=g,S=g+1,T=g+2;s=jr(this,a,t,n,h,d,m,w,S,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Uf(i,t,e,n,s,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Jr);return h<e.near||h>e.far?null:{distance:h,point:Jr.clone(),object:i}}function jr(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",h,qr);let d=Uf(i,t,e,n,Wr,Xr,qr,Dh);if(d){let m=new K;$s.getBarycoord(Dh,Wr,Xr,qr,m),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",h,$r),d.uv=new ee().addScaledVector(Yr,m.x).addScaledVector(Zr,m.y).addScaledVector($r,m.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",h,$r),d.uv1=new ee().addScaledVector(Yr,m.x).addScaledVector(Zr,m.y).addScaledVector($r,m.z)),a&&(i.getVertexAttribute("normal",o,Ih),i.getVertexAttribute("normal",l,Ph),i.getVertexAttribute("normal",h,Lh),d.normal=new K().addScaledVector(Ih,m.x).addScaledVector(Ph,m.y).addScaledVector(Lh,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new K,materialIndex:0};$s.getNormal(Wr,Xr,qr,c.normal),d.face=c,d.barycoord=m}return d}var Sa=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,h=we,d=we,m,c){super(null,a,o,l,h,d,s,r,m,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Bi=new zi,Ff=new ee(.5,.5),Qr=new K,ki=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],d=r[4],m=r[5],c=r[6],f=r[7],p=r[8],v=r[9],g=r[10],y=r[11],w=r[12],S=r[13],T=r[14],E=r[15];if(s[0].setComponents(h-a,f-d,y-p,E-w).normalize(),s[1].setComponents(h+a,f+d,y+p,E+w).normalize(),s[2].setComponents(h+o,f+m,y+v,E+S).normalize(),s[3].setComponents(h-o,f-m,y-v,E-S).normalize(),n)s[4].setComponents(l,c,g,T).normalize(),s[5].setComponents(h-l,f-c,y-g,E-T).normalize();else if(s[4].setComponents(h-l,f-c,y-g,E-T).normalize(),e===xn)s[5].setComponents(h+l,f+c,y+g,E+T).normalize();else if(e===Ws)s[5].setComponents(l,c,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=Ff.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=new fe,ba=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wa=new K,Ta=new K,Uh=new fe,ks=new js,ta=new zi,Il=new K,Fh=new K,Aa=class extends sn{constructor(t=new We,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);t.setAttribute("lineDistance",new be(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;Uh.copy(s).invert(),ks.copy(t.ray).applyMatrix4(Uh);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=h){let y=d.getX(v),w=d.getX(v+1),S=ea(this,t,ks,l,y,w,v);S&&e.push(S)}if(this.isLineLoop){let v=d.getX(p-1),g=d.getX(f),y=ea(this,t,ks,l,v,g,p-1);y&&e.push(y)}}else{let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=h){let y=ea(this,t,ks,l,v,v+1,v);y&&e.push(y)}if(this.isLineLoop){let v=ea(this,t,ks,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ea(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(wa,Ta,Il,Fh)>n)return;Il.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Il);if(!(h<t.near||h>t.far))return{distance:h,point:Fh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Oh=new K,Bh=new K,Qs=class extends Aa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Oh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oh.distanceTo(Bh);t.setAttribute("lineDistance",new be(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends $e{constructor(t=[],e=ei,n,s,r,a,o,l,h,d){super(t,e,n,s,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ti=class extends $e{constructor(t,e,n=En,s,r,a,o=we,l=we,h,d=Bn,m=1){if(d!==Bn&&d!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:m};super(c,s,r,a,o,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},er=class extends ti{constructor(t,e=En,n=ei,s,r,a=we,o=we,l,h=Bn){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_s=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],d=[],m=[],c=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(m,2));function p(v,g,y,w,S,T,E,_,u,x,M){let b=T/u,A=E/x,R=T/2,P=E/2,D=_/2,O=u+1,V=x+1,F=0,H=0,W=new K;for(let I=0;I<V;I++){let q=I*A-P;for(let k=0;k<O;k++){let N=k*b-R;W[v]=N*w,W[g]=q*S,W[y]=D,h.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[y]=_>0?1:-1,d.push(W.x,W.y,W.z),m.push(k/u),m.push(1-I/x),F+=1}}for(let I=0;I<x;I++)for(let q=0;q<u;q++){let k=c+q+O*I,N=c+q+O*(I+1),z=c+(q+1)+O*(I+1),B=c+(q+1)+O*I;l.push(k,N,B),l.push(N,z,B),H+=6}o.addGroup(f,H,M),f+=H,c+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,d=l+1,m=t/o,c=e/l,f=[],p=[],v=[],g=[];for(let y=0;y<d;y++){let w=y*c-a;for(let S=0;S<h;S++){let T=S*m-r;p.push(T,-w,0),v.push(0,0,1),g.push(S/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let w=0;w<o;w++){let S=w+h*y,T=w+h*(y+1),E=w+1+h*(y+1),_=w+1+h*y;f.push(S,T,_),f.push(T,E,_)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var sr=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,d=[],m=new K,c=new K,f=[],p=[],v=[],g=[];for(let y=0;y<=n;y++){let w=[],S=y/n,T=a+S*o,E=t*Math.cos(T),_=Math.sqrt(t*t-E*E),u=0;y===0&&a===0?u=.5/e:y===n&&l===Math.PI&&(u=-.5/e);for(let x=0;x<=e;x++){let M=x/e,b=s+M*r;m.x=-_*Math.cos(b),m.y=E,m.z=_*Math.sin(b),p.push(m.x,m.y,m.z),c.copy(m).normalize(),v.push(c.x,c.y,c.z),g.push(M+u,1-S),w.push(h++)}d.push(w)}for(let y=0;y<n;y++)for(let w=0;w<e;w++){let S=d[y][w+1],T=d[y][w],E=d[y+1][w],_=d[y+1][w+1];(y!==0||a>0)&&f.push(S,T,_),(y!==n-1||l<Math.PI)&&f.push(T,E,_)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(v,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zh(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=Wi(i[e]);for(let s in n)t[s]=n[s]}return t}function zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var bu={clone:Wi,merge:Ke},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=Of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ra=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ca=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-n;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,l=2*n-e;break;case Nl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=this._offsetPrev,m=this._offsetNext,c=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,y=-c*g+2*c*v-c*p,w=(1+c)*g+(-1.5-2*c)*v+(-.5+c)*p+1,S=(-1-f)*g+(1.5+f)*v+.5*p,T=f*g-f*v;for(let E=0;E!==o;++E)r[E]=y*a[d+E]+w*a[h+E]+S*a[l+E]+T*a[m+E];return r}},Pa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=(n-e)/(s-e),m=1-d;for(let c=0;c!==o;++c)r[c]=a[h+c]*m+a[l+c]*d;return r}},La=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*v+a[l+g]*p;return r}let c=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[h+p],g=a[l+p],y=f*c+p*2,w=m[y],S=m[y+1],T=t*c+p*2,E=d[T],_=d[T+1],u=Vf(n,e,w,E,s);r[p]=wu(u,v,S,_,g)}return r}};function wu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(e,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),na(t.settings)&&(n.settings={inTangents:ls(t.settings.inTangents,Array),outTangents:ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;na(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;na(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Wt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(s)l=!0;else{let m=o*n,c=m-n,f=m+n;for(let p=0;p!==n;++p){let v=e[m+p];if(v!==e[c+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,c=a*n;for(let f=0;f!==n;++f)e[c+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ga;var _i=class extends un{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Vs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let d=h+o;h!==d;h+=4)nn.slerpFlat(r,0,a,h-o,a,h,l);return r}},rr=class extends un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends un{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Vs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends un{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return h.push(d,m),this},this.removeHandler=function(d){let m=h.indexOf(d);return m!==-1&&h.splice(m,2),this},this.getHandler=function(d){for(let m=0,c=h.length;m<c;m+=2){let f=h[m],p=h[m+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new K,sa=new nn,Un=new K,ar=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ia,sa,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fi=new K,Gh=new ee,Hh=new ee,Qe=class extends ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Hh),e.subVectors(Hh,Gh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ka=class extends ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ys=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cs=-90,hs=1,vs=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(cs,hs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(cs,hs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(cs,hs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(cs,hs,t,e);l.layers=this.layers,this.add(l);let h=new Qe(cs,hs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,d]=this.children,m=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,c,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Va=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",Gf=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Hf="[^"+mc.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",gc),Xf=/(WCOD+)?/.source.replace("WCOD",Hf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Zf=new RegExp("^"+Wf+Xf+qf+Yf+"$"),$f=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Ul=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(t){let e=Zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(e.objectIndex)||ra.includes(s)||ra.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Ul;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Sc=class Sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var Fl=Sc;function xc(i,t,e,n){let s=Kf(n);switch(e){case ic:return i*t;case rc:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case to:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case pr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Eo:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Co:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mr:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(i){switch(i){case dn:case Ql:return{byteLength:1,components:1};case bs:case tc:case Rn:return{byteLength:2,components:1};case Ka:case Ja:return{byteLength:2,components:4};case En:case $a:case _n:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jf(i){let t=new WeakMap;function e(l,h){let d=l.array,m=l.usage,c=d.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,d,m),l.onUploadCallback();let p;if(d instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=i.HALF_FLOAT;else if(d instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=i.SHORT;else if(d instanceof Uint32Array)p=i.UNSIGNED_INT;else if(d instanceof Int32Array)p=i.INT;else if(d instanceof Int8Array)p=i.BYTE;else if(d instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,d){let m=h.array,c=h.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,m);else{c.sort(s);let f=0;for(let p=1;p<c.length;p++){let v=c[f],g=c[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,c[f]=g)}c.length=f+1;for(let p=0,v=c.length;p<v;p++){let g=c[p];i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:a,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,Kp=`uniform sampler2D dfgLUT;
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
}`,Jp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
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
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Am=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Qf,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:yp,color_pars_vertex:vp,color_vertex:Mp,common:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Ep,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Ip,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:$p,lights_physical_pars_fragment:Kp,lights_fragment_begin:Jp,lights_fragment_maps:jp,lights_fragment_end:Qp,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:y0,normal_vertex:v0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:E0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:I0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:Z0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:J0,background_vert:j0,background_frag:Q0,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distance_vert:am,distance_frag:om,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:ym,meshphong_vert:vm,meshphong_frag:Mm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Am,points_frag:Em,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Im,sprite_frag:Pm},yr=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=tn),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vs(1,10,null),this._boxMesh=new Ie(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,t,e){return new yr(i,{minFilter:ni,generateMipmaps:t,type:Rn,colorSpace:Gs,depthBuffer:e})}function Ts(i,t,e){return new Be({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Le,blending:Vi,depthTest:!1,depthWrite:!1})}function Au(i){return Ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(i){return Ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lm=256,Ru=256,Dm=512,Tc=class{constructor(t){this._cubeMapGenerator=new Uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lo(6/r),16),Lm),o=Math.min(2*a,Ru),l=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=tn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nm());let c=this._blurMaterial.uniforms;return c.envMap.value=m.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(m.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ei||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Lo(s),Ru),Dm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nm(){return Ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Hn={basic:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ke([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ke([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ke([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ke([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ke([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ke([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ke([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ke([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ke([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ke([Rt.common,Rt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ke([Rt.lights,Rt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Hn.physical={uniforms:Ke([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Do={r:0,b:0,g:0},Um=new fe,Zu=new Xt;Zu.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,h,d=null,m=0,c=null,f=new WeakMap,p=null;function v(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let u=_.mapping;(u===ei||u===Mi||u===lr||u===cr)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(E):_=t.get(_)}return _}function g(E){let _=E.background,u=f.get(E);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(E,u));let x=E.backgroundBlurriness;if(u.texture!==_||u.version!==_.pmremVersion||u.blurriness!==x){let M=_.image;if(!(M&&(_.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;p===null&&(p=new Tc(i)),u.renderTarget=p.fromTexture(_,x,u.renderTarget),u.texture!==_&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),_.addEventListener("dispose",u.onTextureDispose),u.texture=_),u.version=_.pmremVersion,u.blurriness=x}return u.renderTarget.texture}function y(E){let _=!1,u=v(E);u===null?S(a,o):u&&u.isColor&&(S(u,1),_=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,_){let u=v(_);u&&u.isCubeTexture?(h===void 0&&(h=new Ie(new _s(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Wi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=u,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(_.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Zu),h.material.toneMapped=ne.getTransfer(u.colorSpace)!==de,(d!==u||m!==u.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,d=u,m=u.version,c=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new Ie(new ir(2,2),new Be({name:"BackgroundMaterial",uniforms:Wi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ne.getTransfer(u.colorSpace)!==de,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(d!==u||m!==u.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=u,m=u.version,c=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,_){E.getRGB(Do,pc(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,_,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:y,addToRenderList:w,dispose:T}}function Om(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(A,R,P,D,O){let V=!1,F=m(A,D,P,R);r!==F&&(r=F,h(r.object)),V=f(A,D,P,O),V&&p(A,D,P,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(A,R,P,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function h(A){return i.bindVertexArray(A)}function d(A){return i.deleteVertexArray(A)}function m(A,R,P,D){let O=D.wireframe===!0,V=n[R.id];V===void 0&&(V={},n[R.id]=V);let F=A.isInstancedMesh===!0?A.id:0,H=V[F];H===void 0&&(H={},V[F]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let I=W[O];return I===void 0&&(I=c(l()),W[O]=I),I}function c(A){let R=[],P=[],D=[];for(let O=0;O<e;O++)R[O]=0,P[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:A,attributes:{},index:null}}function f(A,R,P,D){let O=r.attributes,V=R.attributes,F=0,H=P.getAttributes();for(let W in H)if(H[W].location>=0){let q=O[W],k=V[W];if(k===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),q===void 0||q.attribute!==k||k&&q.data!==k.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(A,R,P,D){let O={},V=R.attributes,F=0,H=P.getAttributes();for(let W in H)if(H[W].location>=0){let q=V[W];q===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let k={};k.attribute=q,q&&q.data&&(k.data=q.data),O[W]=k,F++}r.attributes=O,r.attributesNum=F,r.index=D}function v(){let A=r.newAttributes;for(let R=0,P=A.length;R<P;R++)A[R]=0}function g(A){y(A,0)}function y(A,R){let P=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;P[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),O[A]!==R&&(i.vertexAttribDivisor(A,R),O[A]=R)}function w(){let A=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==A[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function S(A,R,P,D,O,V,F){F===!0?i.vertexAttribIPointer(A,R,P,O,V):i.vertexAttribPointer(A,R,P,D,O,V)}function T(A,R,P,D){v();let O=D.attributes,V=P.getAttributes(),F=R.defaultAttributeValues;for(let H in V){let W=V[H];if(W.location>=0){let I=O[H];if(I===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(I=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(I=A.instanceColor)),I!==void 0){let q=I.normalized,k=I.itemSize,N=t.get(I);if(N===void 0)continue;let z=N.buffer,B=N.type,$=N.bytesPerElement,Y=B===i.INT||B===i.UNSIGNED_INT||I.gpuType===$a;if(I.isInterleavedBufferAttribute){let J=I.data,tt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ht=I.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)y(W.location+lt,J.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<W.locationSize;lt++)g(W.location+lt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let lt=0;lt<W.locationSize;lt++)S(W.location+lt,k/W.locationSize,B,q,tt*$,(ht+k/W.locationSize*lt)*$,Y)}else{if(I.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)y(W.location+J,I.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let J=0;J<W.locationSize;J++)g(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,z);for(let J=0;J<W.locationSize;J++)S(W.location+J,k/W.locationSize,B,q,k*$,k/W.locationSize*J*$,Y)}}else if(F!==void 0){let q=F[H];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(W.location,q);break;case 3:i.vertexAttrib3fv(W.location,q);break;case 4:i.vertexAttrib4fv(W.location,q);break;default:i.vertexAttrib1fv(W.location,q)}}}}w()}function E(){M();for(let A in n){let R=n[A];for(let P in R){let D=R[P];for(let O in D){let V=D[O];for(let F in V)d(V[F].object),delete V[F];delete D[O]}}delete n[A]}}function _(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let P in R){let D=R[P];for(let O in D){let V=D[O];for(let F in V)d(V[F].object),delete V[F];delete D[O]}}delete n[A.id]}function u(A){for(let R in n){let P=n[R];for(let D in P){let O=P[D];if(O[A.id]===void 0)continue;let V=O[A.id];for(let F in V)d(V[F].object),delete V[F];delete O[A.id]}}}function x(A){for(let R in n){let P=n[R],D=A.isInstancedMesh===!0?A.id:0,O=P[D];if(O!==void 0){for(let V in O){let F=O[V];for(let H in F)d(F[H].object),delete F[H];delete O[V]}delete P[D],Object.keys(P).length===0&&delete n[R]}}}function M(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:x,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Bm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let c=0;for(let f=0;f<d;f++)c+=h[f];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Cn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let x=u===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==dn&&u!==_n&&!x&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=l(h);d!==h&&(Gt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:T,maxSamples:E,samples:_}}function km(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,c){let f=m.length!==0||c||n!==0||s;return s=c,n=m.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,c){e=d(m,c,0)},this.setState=function(m,c,f){let p=m.clippingPlanes,v=m.clipIntersection,g=m.clipShadows,y=i.get(m);if(!s||p===null||p.length===0||r&&!g)r?d(null):h();else{let w=r?0:n,S=w*4,T=y.clippingState||null;l.value=T,T=d(p,c,S,f);for(let E=0;E!==S;++E)T[E]=e[E];y.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,c,f,p){let v=m!==null?m.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let y=f+v*4,w=c.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<y)&&(g=new Float32Array(y));for(let S=0,T=f;S!==v;++S,T+=4)a.copy(m[S]).applyMatrix4(w,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Cu=256,Vm=3,Gm=20,$u=256,Ku=16,Hm=3,Wm=new K,Xm=new Qt,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wm}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,c=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xm));let g=new vs(n,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=m,l.autoClearColor=c,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cu,Lo(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===Mi?this._setSize(t.image.length===0?Cu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),n=Math.log2(t)-Vm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qm(),this._integrationMaterial=Ym());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qm(){return Ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function Ym(){return Ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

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
	`)}function Zm(){return Ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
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
	`)}function $m(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,f=!1){return c==null?null:f?a(c):r(c)}function r(c){if(c&&c.isTexture){let f=c.mapping;if(f===lr||f===cr)if(t.has(c)){let p=t.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let v=new yr(p.height);return v.fromEquirectangularTexture(i,c),t.set(c,v),c.addEventListener("dispose",h),o(v.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let f=c.mapping,p=f===lr||f===cr,v=f===ei||f===Mi;if(p||v){let g=e.get(c),y=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==y)return n===null&&(n=new Oo(i)),g=p?n.fromEquirectangular(c,g):n.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let w=c.image;return p&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new Oo(i)),g=p?n.fromEquirectangular(c):n.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",d),g.texture):null}}}return c}function o(c,f){return f===lr?c.mapping=ei:f===cr&&(c.mapping=Mi),c}function l(c){let f=0,p=6;for(let v=0;v<p;v++)c[v]!==void 0&&f++;return f===p}function h(c){let f=c.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(c){let f=c.target;f.removeEventListener("dispose",d);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Km(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function Jm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function d(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function m(p){let v=p.index,g=p.attributes.position,y=0;if(g===void 0)return;let w=v!==null?v.count:g.count-1,S=g.count>=65535?Js:Ks,T=new S(Math.ceil(w/3)*6,1),E=T.array;if(v!==null){let u=v.array;y=v.version;for(let x=0,M=0;x<w;x+=3){let b=u[x+0],A=u[x+1],R=u[x+2];E[M++]=b,E[M++]=A,E[M++]=A,E[M++]=R,E[M++]=R,E[M++]=b}}else{y=g.version;for(let u=0,x=0;u<w;u+=3){let M=u+0,b=u+1,A=u+2;E[x++]=M,E[x++]=b,E[x++]=b,E[x++]=A,E[x++]=A,E[x++]=M}}T.version=y;let _=r.get(p);_&&t.remove(_),r.set(p,T)}function c(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&m(p)}else m(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:h,update:d,getWireframeAttribute:c,dispose:f}}function jm(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,c){i.drawElements(n,c,r,m*a),e.update(c,n,1)}function h(m,c,f){f!==0&&(i.drawElementsInstanced(n,c,r,m*a,f),e.update(c,n,f))}function d(m,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,m,0,f);let v=0;for(let g=0;g<f;g++)v+=c[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function Qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tg(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,c=n.get(o);if(c===void 0||c.count!==m){let M=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",M)};c!==void 0&&c.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let T=o.attributes.position.count*S,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let _=new Float32Array(T*E*4*m),u=new qs(_,T,E,m);u.type=_n,u.needsUpdate=!0;let x=S*4;for(let b=0;b<m;b++){let A=g[b],R=y[b],P=w[b],D=T*E*4*b;for(let O=0;O<A.count;O++){let V=O*x;f===!0&&(s.fromBufferAttribute(A,O),_[D+V+0]=s.x,_[D+V+1]=s.y,_[D+V+2]=s.z,_[D+V+3]=0),p===!0&&(s.fromBufferAttribute(R,O),_[D+V+4]=s.x,_[D+V+5]=s.y,_[D+V+6]=s.z,_[D+V+7]=0),v===!0&&(s.fromBufferAttribute(P,O),_[D+V+8]=s.x,_[D+V+9]=s.y,_[D+V+10]=s.z,_[D+V+11]=P.itemSize===4?s.w:1)}}c={count:m,texture:u,size:new ee(T,E)},n.set(o,c),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function eg(i,t,e,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,m=h.geometry,c=t.get(h,m);if(r.get(c)!==d&&(t.update(c),r.set(c,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return c}function o(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var ng={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function ig(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,d=new We;d.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new be([0,2,0,0,2,0],2));let m=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ie(d,m),f=new ka(-1,1,1,-1,0,1),p=null,v=null,g=!1,y,w=null,S=[],T=!1,E=performance.now();this.setSize=function(_,u){a.setSize(_,u),o!==null&&o.setSize(_,u),l!==null&&l.setSize(_,u);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(_,u)}},this.setEffects=function(_){S=_,T=S.length>0&&S[0].isRenderPass===!0;let u=a.width,x=a.height;S.length>0&&o===null&&(o=new hn(u,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(u,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(b=>b.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&h===null&&(h=new ti(u,x),r===!0&&(h.format=Vn,h.type=Hi)),a.dispose(),a.depthTexture=M?h:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let b=0;b<S.length;b++){let A=S[b];A.setSize&&A.setSize(u,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(_,u){if(g||_.toneMapping===kn&&S.length===0)return!1;if(w=u,u!==null){let x=u.width,M=u.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return T===!1&&_.setRenderTarget(a),y=_.toneMapping,_.toneMapping=kn,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=y,g=!0;let u=performance.now(),x=(u-E)/1e3;E=u;let M=a,b=o;for(let A=0;A<S.length;A++){let R=S[A];R.enabled!==!1&&(R.render(_,b,M,x),R.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,m.defines={},ne.getTransfer(p)===de&&(m.defines.SRGB_TRANSFER="");let A=ng[v];A&&(m.defines[A]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(w),_.render(c,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}var Ju=new $e,ju=new ti(1,1),Qu=new er(1),td=new qs,ed=new va,nd=new tr,Iu=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Nu=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Nu.set(n),i.uniformMatrix2fv(this.addr,!1,Nu),Ve(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),Ve(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),Ve(e,n)}}function ug(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=cc,i.needsUpdate=!0),i}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(ju):r=Ju,e.setTexture2D(t||r,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Qu):r=nd,e.setTextureCube(t||r,s)}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}function wg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function Ag(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Eg(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Dg(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Ug(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function zg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(ju):a=Ju;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function kg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function Vg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Qu):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function Hg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Eg;case 35674:return Rg;case 35675:return Cg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}var Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hg(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Uu(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Uu(e,h===void 0?new Ac(o,i,t):new Ec(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Rc(o),Uu(e,m)),e=m}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ou=new Xt;function Zg(i){ne._getMatrix(Ou,ne.workingColorSpace,i);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yg(i.getShaderSource(t),o)}else return r}function $g(i,t){let e=Zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kg={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Zl]:"Custom"};function Jg(i,t){let e=Kg[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var No=new K;function jg(){ne.getLuminanceCoefficients(No);let i=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _r(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(nx,ix)}function ix(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cc(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ax={[or]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[Mi]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ox(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=cx(e),m=ux(e),c=Qg(e),f=tx(r),p=s.createProgram(),v,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_r).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_r).join(`
`),g.length>0&&(g+=`
`)):(v=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),g=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?te.tonemapping_pars_fragment:"",e.toneMapping!==kn?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),a=Cc(a),a=zu(a,e),a=ku(a,e),o=Cc(o),o=zu(o,e),o=ku(o,e),a=Vu(a),o=Vu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=y+v+a,S=y+g+o,T=Fu(s,s.VERTEX_SHADER,w),E=Fu(s,s.FRAGMENT_SHADER,S);s.attachShader(p,T),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(E)||"",D=A.trim(),O=R.trim(),V=P.trim(),F=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,E);else{let W=Bu(s,T,"vertex"),I=Bu(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+W+`
`+I)}else D!==""?Gt("WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(H=!1);H&&(b.diagnostics={runnable:F,programLog:D,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(T),s.deleteShader(E),u=new ws(s,p),x=ex(s,p)}let u;this.getUniforms=function(){return u===void 0&&_(this),u};let x;this.getAttributes=function(){return x===void 0&&_(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,Xg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=E,this}var fx=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function px(i){return i===Si||i===pr||i===mr}function mx(i,t,e,n,s,r){let a=new Ys,o=new Ic,l=new Set,h=[],d=new Map,m=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return l.add(u),u===0?"uv":`uv${u}`}function p(u,x,M,b,A,R){let P=b.fog,D=A.geometry,O=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?b.environment:null,V=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,F=t.get(u.envMap||O,V),H=c[u.type],W=n.precision;u.precision!==null&&(W=n.getMaxPrecision(u.precision),W!==u.precision&&Gt("WebGLProgram.getParameters:",u.precision,"not supported, using",W,"instead."));let I=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=I!==void 0?I.length:0,k=0;D.morphAttributes.position!==void 0&&(k=1),D.morphAttributes.normal!==void 0&&(k=2),D.morphAttributes.color!==void 0&&(k=3);let N,z,B,$;if(H){let At=Hn[H];N=At.vertexShader,z=At.fragmentShader}else{N=u.vertexShader,z=u.fragmentShader;let At=o.getVertexShaderStage(u),Dt=o.getFragmentShaderStage(u);o.update(u,At,Dt),B=At.id,$=Dt.id}let Y=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),tt=A.isInstancedMesh===!0,ht=A.isBatchedMesh===!0,lt=!!u.map,pt=!!u.matcap,mt=!!F,ft=mt&&F.isPMREMTexture===!0,it=!!u.aoMap,Mt=!!u.lightMap,It=!!u.bumpMap&&u.wireframe===!1,Ct=!!u.normalMap,jt=!!u.displacementMap,Ht=!!u.emissiveMap,ye=!!u.metalnessMap,pe=!!u.roughnessMap,me=u.anisotropy>0,Z=u.clearcoat>0,oe=u.diffuseRoughness>0,qt=u.dispersion>0,Yt=u.retroreflectivity>0,_t=u.iridescence>0,ge=u.sheen>0,Bt=u.transmission>0,zt=me&&!!u.anisotropyMap,U=Z&&!!u.clearcoatMap,C=Z&&!!u.clearcoatNormalMap,j=Z&&!!u.clearcoatRoughnessMap,dt=oe&&!!u.diffuseRoughnessMap,ot=_t&&!!u.iridescenceMap,yt=_t&&!!u.iridescenceThicknessMap,vt=ge&&!!u.sheenColorMap,rt=ge&&!!u.sheenRoughnessMap,at=!!u.specularMap,xt=!!u.specularColorMap,Pt=!!u.specularIntensityMap,G=Bt&&!!u.transmissionMap,st=Bt&&!!u.thicknessMap,ut=!!u.gradientMap,gt=!!u.alphaMap,wt=u.alphaTest>0,Tt=!!u.alphaHash,Vt=!!u.extensions,ct=kn;u.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Zt=ft?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ft={shaderID:H,shaderType:u.type,shaderName:u.name,vertexShader:N,fragmentShader:z,defines:u.defines,customVertexShaderID:B,customFragmentShaderID:$,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:W,batching:ht,batchingColor:ht&&A._colorsTexture!==null,instancing:tt,instancingColor:tt&&A.instanceColor!==null,instancingMorph:tt&&A.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:lt,matcap:pt,envMap:mt,envMapMode:mt&&F.mapping,envMapPMREM:ft,envMapMaxLod:ft?Zt.length-1:null,envMapSize:ft?Zt[0].width:null,aoMap:it,lightMap:Mt,bumpMap:It,normalMap:Ct,displacementMap:jt,emissiveMap:Ht,normalMapObjectSpace:Ct&&u.normalMapType===hu,normalMapTangentSpace:Ct&&u.normalMapType===ac,packedNormalMap:Ct&&u.normalMapType===ac&&px(u.normalMap.format),metalnessMap:ye,roughnessMap:pe,anisotropy:me,anisotropyMap:zt,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:oe,diffuseRoughnessMap:dt,dispersion:qt,retroreflection:Yt,iridescence:_t,iridescenceMap:ot,iridescenceThicknessMap:yt,sheen:ge,sheenColorMap:vt,sheenRoughnessMap:rt,specularMap:at,specularColorMap:xt,specularIntensityMap:Pt,transmission:Bt,transmissionMap:G,thicknessMap:st,gradientMap:ut,opaque:u.transparent===!1&&u.blending===Ss&&u.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Tt,combine:u.combine,mapUv:lt&&f(u.map.channel),aoMapUv:it&&f(u.aoMap.channel),lightMapUv:Mt&&f(u.lightMap.channel),bumpMapUv:It&&f(u.bumpMap.channel),normalMapUv:Ct&&f(u.normalMap.channel),displacementMapUv:jt&&f(u.displacementMap.channel),emissiveMapUv:Ht&&f(u.emissiveMap.channel),metalnessMapUv:ye&&f(u.metalnessMap.channel),roughnessMapUv:pe&&f(u.roughnessMap.channel),anisotropyMapUv:zt&&f(u.anisotropyMap.channel),clearcoatMapUv:U&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(u.sheenRoughnessMap.channel),specularMapUv:at&&f(u.specularMap.channel),specularColorMapUv:xt&&f(u.specularColorMap.channel),specularIntensityMapUv:Pt&&f(u.specularIntensityMap.channel),transmissionMapUv:G&&f(u.transmissionMap.channel),thicknessMapUv:st&&f(u.thicknessMap.channel),alphaMapUv:gt&&f(u.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||me),vertexNormals:!!D.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(lt||gt),fog:!!P,useFog:u.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||D.attributes.normal===void 0&&Ct===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:J,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:k,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:lt&&u.map.isVideoTexture===!0&&ne.getTransfer(u.map.colorSpace)===de,decodeVideoTextureEmissive:Ht&&u.emissiveMap.isVideoTexture===!0&&ne.getTransfer(u.emissiveMap.colorSpace)===de,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===ze,flipSided:u.side===Le,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Vt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&u.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(u){let x=[];if(u.shaderID?x.push(u.shaderID):(x.push(u.customVertexShaderID),x.push(u.customFragmentShaderID)),u.defines!==void 0)for(let M in u.defines)x.push(M),x.push(u.defines[M]);return u.isRawShaderMaterial===!1&&(g(x,u),y(x,u)),x.push(u.customProgramCacheKey),x.join()}function g(u,x){u.push(x.precision),u.push(x.outputColorSpace),u.push(x.envMapMode),u.push(x.envMapPMREM),u.push(x.envMapMaxLod),u.push(x.envMapSize),u.push(x.mapUv),u.push(x.alphaMapUv),u.push(x.lightMapUv),u.push(x.aoMapUv),u.push(x.bumpMapUv),u.push(x.normalMapUv),u.push(x.displacementMapUv),u.push(x.emissiveMapUv),u.push(x.metalnessMapUv),u.push(x.roughnessMapUv),u.push(x.anisotropyMapUv),u.push(x.clearcoatMapUv),u.push(x.clearcoatNormalMapUv),u.push(x.clearcoatRoughnessMapUv),u.push(x.diffuseRoughnessMapUv),u.push(x.iridescenceMapUv),u.push(x.iridescenceThicknessMapUv),u.push(x.sheenColorMapUv),u.push(x.sheenRoughnessMapUv),u.push(x.specularMapUv),u.push(x.specularColorMapUv),u.push(x.specularIntensityMapUv),u.push(x.transmissionMapUv),u.push(x.thicknessMapUv),u.push(x.combine),u.push(x.fogExp2),u.push(x.sizeAttenuation),u.push(x.morphTargetsCount),u.push(x.numSunLights),u.push(x.numDirLights),u.push(x.numPointLights),u.push(x.numSpotLights),u.push(x.numSpotLightMaps),u.push(x.numHemiLights),u.push(x.numRectAreaLights),u.push(x.numSunLightShadows),u.push(x.numDirLightShadows),u.push(x.numPointLightShadows),u.push(x.numSpotLightShadows),u.push(x.numSpotLightShadowsWithMaps),u.push(x.numLightProbeGrids),u.push(x.shadowMapType),u.push(x.toneMapping),u.push(x.numClippingPlanes),u.push(x.numClipIntersection),u.push(x.depthPacking)}function y(u,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function w(u){let x=c[u.type],M;if(x){let b=Hn[x];M=bu.clone(b.uniforms)}else M=u.uniforms;return M}function S(u,x){let M=d.get(x);return M!==void 0?++M.usedTimes:(M=new dx(i,x,u,s),h.push(M),d.set(x,M)),M}function T(u){if(--u.usedTimes===0){let x=h.indexOf(u);h[x]=h[h.length-1],h.pop(),d.delete(u.cacheKey),u.destroy()}}function E(u){o.remove(u)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:w,acquireProgram:S,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:_}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function o(c,f,p,v,g,y){let w=i[t];return w===void 0?(w={id:c.id,object:c,geometry:f,material:p,materialVariant:a(c),groupOrder:v,renderOrder:c.renderOrder,z:g,group:y},i[t]=w):(w.id=c.id,w.object=c,w.geometry=f,w.material=p,w.materialVariant=a(c),w.groupOrder=v,w.renderOrder=c.renderOrder,w.z=g,w.group=y),t++,w}function l(c,f,p,v,g,y,w){w.reversedDepth===!0&&(g=-g);let S=o(c,f,p,v,g,y);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function h(c,f,p,v,g,y){let w=o(c,f,p,v,g,y);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):e.unshift(w)}function d(c,f){e.length>1&&e.sort(c||xx),n.length>1&&n.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function m(){for(let c=t,f=i.length;c<f;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:d}}function _x(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wu,i.set(n,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Qt};break;case"SpotLight":e={position:new K,direction:new K,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function Sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){let t=new yx,e=vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new fe,a=new fe;function o(h){let d=0,m=0,c=0,f=0,p=0,v=0,g=0,y=0,w=0,S=0,T=0,E=0,_=0,u=0,x=0,M=0;h.sort(Sx);for(let A=0,R=h.length;A<R;A++){let P=h[A],D=P.color,O=P.intensity,V=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Si?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=D.r*O,m+=D.g*O,c+=D.b*O;else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,I=e.get(P);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=I,n.sunShadowMap[p]=F;let q=W.getViewportCount();for(let k=0;k<q;k++)n.sunShadowMatrix[v+k]=W.getMatrix(k),n.sunShadowCascade[v+k]=W._cascadeData[k];v+=q,p++}n.sun[f]=H,f++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,I=e.get(P);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,n.directionalShadow[g]=I,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=H,g++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(D).multiplyScalar(O),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[w]=H;let W=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,W.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[w]=W.matrix,P.castShadow){let I=e.get(P);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,n.spotShadow[w]=I,n.spotShadowMap[w]=F,u++}w++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(D).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=H,S++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let W=P.shadow,I=e.get(P);I.shadowIntensity=W.intensity,I.shadowBias=W.bias,I.shadowNormalBias=W.normalBias,I.shadowRadius=W.radius,I.shadowMapSize=W.mapSize,I.shadowCameraNear=W.camera.near,I.shadowCameraFar=W.camera.far,n.pointShadow[y]=I,n.pointShadowMap[y]=F,n.pointShadowMatrix[y]=P.shadow.matrix,_++}n.point[y]=H,y++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(O),H.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[T]=H,T++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=c;let b=n.hash;(b.sunLength!==f||b.directionalLength!==g||b.pointLength!==y||b.spotLength!==w||b.rectAreaLength!==S||b.hemiLength!==T||b.numSunShadows!==p||b.numDirectionalShadows!==E||b.numPointShadows!==_||b.numSpotShadows!==u||b.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=g,n.spot.length=w,n.rectArea.length=S,n.point.length=y,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+x-M,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=M,b.sunLength=f,b.directionalLength=g,b.pointLength=y,b.spotLength=w,b.rectAreaLength=S,b.hemiLength=T,b.numSunShadows=p,b.numDirectionalShadows=E,b.numPointShadows=_,b.numSpotShadows=u,b.numSpotMaps=x,n.version=Mx++)}function l(h,d){let m=0,c=0,f=0,p=0,v=0,g=0,y=d.matrixWorldInverse;for(let w=0,S=h.length;w<S;w++){let T=h[w];if(T.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(y),m++}else if(T.isDirectionalLight){let E=n.directional[c];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),c++}else if(T.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),p++}else if(T.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(y),a.identity(),r.copy(T.matrixWorld),r.premultiply(y),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(y),f++}else if(T.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(y),g++}}}return{setup:o,setupView:l,state:n}}function Xu(i){let t=new bx(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,c)=>m.priority-c.priority||m.id-c.id)}function h(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function wx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xu(i),t.set(s,[o])):r>=a.length?(o=new Xu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`,Ex=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Rx=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],qu=new fe,xr=new K,wc=new K;function Cx(i,t,e){let n=new ki,s=new ee,r=new ee,a=new re,o=new Ra,l=new Ca,h={},d=e.maxTextureSize,m={[vi]:Le,[Le]:vi,[ze]:ze},c=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let y=this.type;this.render=function(_,u,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===qh&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let M=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Vi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=y!==this.type;P&&u.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=_.length;D<O;D++){let V=_[D],F=V.shadow;if(F===void 0){Gt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ms){if(V.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hn(s.x,s.y,{format:Si,type:Rn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new ti(s.x,s.y,_n),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Bn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we}else V.isPointLight?(F.map=new yr(s.x),F.map.depthTexture=new er(s.x,En)):(F.map=new hn(s.x,s.y),F.map.depthTexture=new ti(s.x,s.y,En)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Bn,this.type===or?(F.map.depthTexture.compareFunction=W?lc:oc,F.map.depthTexture.minFilter=tn,F.map.depthTexture.magFilter=tn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=we,F.map.depthTexture.magFilter=we);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let I=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,x);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:x.layers;for(let k=0;k<I;k++){let N=F.getCamera(k);if(V.isPointLight){let z=F.camera,B=F.matrix,$=V.distance||z.far;$!==z.far&&(z.far=$,z.updateProjectionMatrix()),xr.setFromMatrixPosition(V.matrixWorld),z.position.copy(xr),wc.copy(z.position),wc.add(Ex[k]),z.up.copy(Rx[k]),z.lookAt(wc),z.updateMatrixWorld(),B.makeTranslation(-xr.x,-xr.y,-xr.z),qu.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(qu,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,k),i.clear();else{k===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(k);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),R.viewport(a)}n=F.getFrustum(k),T(u,x,N,V,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ms&&w(F,x),F.needsUpdate=!1}y=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,A)};function w(_,u){let x=t.update(v);c.defines.VSM_SAMPLES!==_.blurSamples&&(c.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new hn(s.x,s.y,{format:Si,type:Rn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),c.uniforms.shadow_pass.value=_.map.depthTexture,c.uniforms.resolution.value.set(_.map.width,_.map.height),c.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(u,null,x,c,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(u,null,x,f,v,null)}function S(_,u,x,M){let b=null,A=x.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)b=A;else if(b=x.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let R=b.uuid,P=u.uuid,D=h[R];D===void 0&&(D={},h[R]=D);let O=D[P];O===void 0&&(O=b.clone(),D[P]=O,u.addEventListener("dispose",E)),b=O}if(b.visible=u.visible,b.wireframe=u.wireframe,M===Ms?b.side=u.shadowSide!==null?u.shadowSide:u.side:b.side=u.shadowSide!==null?u.shadowSide:m[u.side],b.alphaMap=u.alphaMap,b.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,b.map=u.map,b.clipShadows=u.clipShadows,b.clippingPlanes=u.clippingPlanes,b.clipIntersection=u.clipIntersection,b.displacementMap=u.displacementMap,b.displacementScale=u.displacementScale,b.displacementBias=u.displacementBias,b.wireframeLinewidth=u.wireframeLinewidth,b.linewidth=u.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=x}return b}function T(_,u,x,M,b,A){if(_.visible===!1)return;if(_.layers.test(b)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===Ms)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,_.matrixWorld);let D=t.update(_),O=_.material;if(Array.isArray(O)){let V=D.groups;for(let F=0,H=V.length;F<H;F++){let W=V[F],I=O[W.materialIndex];if(I&&I.visible){let q=S(_,I,M,A);_.onBeforeShadow(i,_,u,x,D,q,W),i.renderBufferDirect(x,null,D,q,_,W),_.onAfterShadow(i,_,u,x,D,q,W)}}}else if(O.visible){let V=S(_,O,M,A);_.onBeforeShadow(i,_,u,x,D,V,null),i.renderBufferDirect(x,null,D,V,_,null),_.onAfterShadow(i,_,u,x,D,V,null)}}let P=_.children;for(let D=0,O=P.length;D<O;D++)T(P[D],u,x,M,b,A)}function E(_){_.target.removeEventListener("dispose",E);for(let x in h){let M=h[x],b=_.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Ix(i,t){function e(){let G=!1,st=new re,ut=null,gt=new re(0,0,0,0);return{setMask:function(wt){ut!==wt&&!G&&(i.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Tt,Vt,ct,Zt){Zt===!0&&(wt*=ct,Tt*=ct,Vt*=ct),st.set(wt,Tt,Vt,ct),gt.equals(st)===!1&&(i.clearColor(wt,Tt,Vt,ct),gt.copy(st))},reset:function(){G=!1,ut=null,gt.set(-1,0,0,0)}}}function n(){let G=!1,st=!1,ut=null,gt=null,wt=null;return{setReversed:function(Tt){if(st!==Tt){let Vt=t.get("EXT_clip_control");Tt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),st=Tt;let ct=wt;wt=null,this.setClear(ct)}},getReversed:function(){return st},setTest:function(Tt){Tt?J(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Tt){ut!==Tt&&!G&&(i.depthMask(Tt),ut=Tt)},setFunc:function(Tt){if(st&&(Tt=Mu[Tt]),gt!==Tt){switch(Tt){case la:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case fs:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Tt}},setLocked:function(Tt){G=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,st&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){G=!1,ut=null,gt=null,wt=null,st=!1}}}function s(){let G=!1,st=null,ut=null,gt=null,wt=null,Tt=null,Vt=null,ct=null,Zt=null;return{setTest:function(Ft){G||(Ft?J(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Ft){st!==Ft&&!G&&(i.stencilMask(Ft),st=Ft)},setFunc:function(Ft,At,Dt){(ut!==Ft||gt!==At||wt!==Dt)&&(i.stencilFunc(Ft,At,Dt),ut=Ft,gt=At,wt=Dt)},setOp:function(Ft,At,Dt){(Tt!==Ft||Vt!==At||ct!==Dt)&&(i.stencilOp(Ft,At,Dt),Tt=Ft,Vt=At,ct=Dt)},setLocked:function(Ft){G=Ft},setClear:function(Ft){Zt!==Ft&&(i.clearStencil(Ft),Zt=Ft)},reset:function(){G=!1,st=null,ut=null,gt=null,wt=null,Tt=null,Vt=null,ct=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,d={},m={},c={},f=new WeakMap,p=[],v=null,g=!1,y=null,w=null,S=null,T=null,E=null,_=null,u=null,x=new Qt(0,0,0),M=0,b=!1,A=null,R=null,P=null,D=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=H>=2);let I=null,q={},k=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),z=new re().fromArray(k),B=new re().fromArray(N);function $(G,st,ut,gt){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(G,Tt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ut;Vt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(st+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let Y={};Y[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(ds),Ct(!1),jt(Ol),J(i.CULL_FACE),Mt(Vi);function J(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function tt(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function ht(G,st){return G===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===st&&c[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),c[i.DRAW_FRAMEBUFFER]=st,c[i.READ_FRAMEBUFFER]=st,!0):c[G]===st?!1:(i.bindFramebuffer(G,st),c[G]=st,!0)}function lt(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),c[G]||null}function pt(G,st){let ut=p,gt=!1;if(G){ut=f.get(st),ut===void 0&&(ut=[],f.set(st,ut));let wt=G.textures;if(ut.length!==wt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Vt=wt.length;Tt<Vt;Tt++)ut[Tt]=i.COLOR_ATTACHMENT0+Tt;ut.length=wt.length,gt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ut)}function mt(G){return v!==G?(i.useProgram(G),v=G,!0):!1}let ft={[Gi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ft[$h]=i.MIN,ft[Kh]=i.MAX;let it={[Wa]:i.ZERO,[Xa]:i.ONE,[Jh]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[qa]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Ya]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(G,st,ut,gt,wt,Tt,Vt,ct,Zt,Ft){if(G===Vi){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),G!==Ha){if(G!==y||Ft!==b){if((w!==Gi||E!==Gi)&&(i.blendEquation(i.FUNC_ADD),w=Gi,E=Gi),Ft)switch(G){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",G);break}else switch(G){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",G);break}S=null,T=null,_=null,u=null,x.set(0,0,0),M=0,y=G,b=Ft}return}wt=wt||st,Tt=Tt||ut,Vt=Vt||gt,(st!==w||wt!==E)&&(i.blendEquationSeparate(ft[st],ft[wt]),w=st,E=wt),(ut!==S||gt!==T||Tt!==_||Vt!==u)&&(i.blendFuncSeparate(it[ut],it[gt],it[Tt],it[Vt]),S=ut,T=gt,_=Tt,u=Vt),(ct.equals(x)===!1||Zt!==M)&&(i.blendColor(ct.r,ct.g,ct.b,Zt),x.copy(ct),M=Zt),y=G,b=!1}function It(G,st){G.side===ze?tt(i.CULL_FACE):J(i.CULL_FACE);let ut=G.side===Le;st&&(ut=!ut),Ct(ut),G.blending===Ss&&G.transparent===!1?Mt(Vi):Mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let gt=G.stencilWrite;o.setTest(gt),gt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function jt(G){G!==Wh?(J(i.CULL_FACE),G!==R&&(G===Ol?i.cullFace(i.BACK):G===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),R=G}function Ht(G){G!==P&&(F&&i.lineWidth(G),P=G)}function ye(G,st,ut){G?(J(i.POLYGON_OFFSET_FILL),(D!==st||O!==ut)&&(D=st,O=ut,a.getReversed()&&(st=-st,ut=-ut),i.polygonOffset(st,ut))):tt(i.POLYGON_OFFSET_FILL)}function pe(G){G?J(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function me(G){G===void 0&&(G=i.TEXTURE0+V-1),I!==G&&(i.activeTexture(G),I=G)}function Z(G,st,ut){ut===void 0&&(I===null?ut=i.TEXTURE0+V-1:ut=I);let gt=q[ut];gt===void 0&&(gt={type:void 0,texture:void 0},q[ut]=gt),(gt.type!==G||gt.texture!==st)&&(I!==ut&&(i.activeTexture(ut),I=ut),i.bindTexture(G,st||Y[G]),gt.type=G,gt.texture=st)}function oe(){let G=q[I];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(G){Wt("WebGLState:",G)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(G){Wt("WebGLState:",G)}}function _t(){try{i.texSubImage2D(...arguments)}catch(G){Wt("WebGLState:",G)}}function ge(){try{i.texSubImage3D(...arguments)}catch(G){Wt("WebGLState:",G)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Wt("WebGLState:",G)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Wt("WebGLState:",G)}}function U(){try{i.texStorage2D(...arguments)}catch(G){Wt("WebGLState:",G)}}function C(){try{i.texStorage3D(...arguments)}catch(G){Wt("WebGLState:",G)}}function j(){try{i.texImage2D(...arguments)}catch(G){Wt("WebGLState:",G)}}function dt(){try{i.texImage3D(...arguments)}catch(G){Wt("WebGLState:",G)}}function ot(G){return m[G]!==void 0?m[G]:i.getParameter(G)}function yt(G,st){m[G]!==st&&(i.pixelStorei(G,st),m[G]=st)}function vt(G){z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function rt(G){B.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),B.copy(G))}function at(G,st){let ut=h.get(st);ut===void 0&&(ut=new WeakMap,h.set(st,ut));let gt=ut.get(G);gt===void 0&&(gt=i.getUniformBlockIndex(st,G.name),i.uniformBlockBinding(st,gt,gt),ut.set(G,gt))}function xt(G,st,ut){let wt=h.get(st).get(G);l[wt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ut),l[wt]=ut)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},I=null,q={},c={},l={},f=new WeakMap,p=[],v=null,g=!1,y=null,w=null,S=null,T=null,E=null,_=null,u=null,x=new Qt(0,0,0),M=0,b=!1,A=null,R=null,P=null,D=null,O=null,z.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:tt,bindFramebuffer:ht,getBoundFramebuffer:lt,drawBuffers:pt,useProgram:mt,setBlending:Mt,setMaterial:It,setFlipSided:Ct,setCullFace:jt,setLineWidth:Ht,setPolygonOffset:ye,setScissorTest:pe,activeTexture:me,bindTexture:Z,unbindTexture:oe,compressedTexImage2D:qt,compressedTexImage3D:Yt,texImage2D:j,texImage3D:dt,pixelStorei:yt,getParameter:ot,updateUBOMapping:at,uniformBlockBinding:xt,texStorage2D:U,texStorage3D:C,texSubImage2D:_t,texSubImage3D:ge,compressedTexSubImage2D:Bt,compressedTexSubImage3D:zt,scissor:vt,viewport:rt,reset:Pt}}function Px(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ee,d=new WeakMap,m=new Set,c,f=new WeakMap,p=new Set,v=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,C){return g?new OffscreenCanvas(U,C):Xs("canvas")}function w(U,C,j){let dt=1,ot=zt(U);if((ot.width>j||ot.height>j)&&(dt=j/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let yt=Math.floor(dt*ot.width),vt=Math.floor(dt*ot.height);c===void 0&&(c=y(yt,vt));let rt=C?y(yt,vt):c;return rt.width=yt,rt.height=vt,rt.getContext("2d").drawImage(U,0,0,yt,vt),Gt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+yt+"x"+vt+")."),rt}else return"data"in U&&Gt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function S(U){return U.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function T(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,C,j,dt,ot,yt=!1){if(U!==null){if(i[U]!==void 0)return i[U];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let vt;dt&&(vt=t.get("EXT_texture_norm16"),vt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=C;if(C===i.RED&&(j===i.FLOAT&&(rt=i.R32F),j===i.HALF_FLOAT&&(rt=i.R16F),j===i.UNSIGNED_BYTE&&(rt=i.R8),j===i.UNSIGNED_SHORT&&vt&&(rt=vt.R16_EXT),j===i.SHORT&&vt&&(rt=vt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.R8UI),j===i.UNSIGNED_SHORT&&(rt=i.R16UI),j===i.UNSIGNED_INT&&(rt=i.R32UI),j===i.BYTE&&(rt=i.R8I),j===i.SHORT&&(rt=i.R16I),j===i.INT&&(rt=i.R32I)),C===i.RG&&(j===i.FLOAT&&(rt=i.RG32F),j===i.HALF_FLOAT&&(rt=i.RG16F),j===i.UNSIGNED_BYTE&&(rt=i.RG8),j===i.UNSIGNED_SHORT&&vt&&(rt=vt.RG16_EXT),j===i.SHORT&&vt&&(rt=vt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RG8UI),j===i.UNSIGNED_SHORT&&(rt=i.RG16UI),j===i.UNSIGNED_INT&&(rt=i.RG32UI),j===i.BYTE&&(rt=i.RG8I),j===i.SHORT&&(rt=i.RG16I),j===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),j===i.UNSIGNED_INT&&(rt=i.RGB32UI),j===i.BYTE&&(rt=i.RGB8I),j===i.SHORT&&(rt=i.RGB16I),j===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),j===i.UNSIGNED_INT&&(rt=i.RGBA32UI),j===i.BYTE&&(rt=i.RGBA8I),j===i.SHORT&&(rt=i.RGBA16I),j===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&(j===i.UNSIGNED_SHORT&&vt&&(rt=vt.RGB16_EXT),j===i.SHORT&&vt&&(rt=vt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),C===i.RGBA){let at=yt?Hs:ne.getTransfer(ot);j===i.FLOAT&&(rt=i.RGBA32F),j===i.HALF_FLOAT&&(rt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(rt=at===de?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&vt&&(rt=vt.RGBA16_EXT),j===i.SHORT&&vt&&(rt=vt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function u(U,C){let j;return U?C===null||C===En||C===Hi?j=i.DEPTH24_STENCIL8:C===_n?j=i.DEPTH32F_STENCIL8:C===bs&&(j=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===En||C===Hi?j=i.DEPTH_COMPONENT24:C===_n?j=i.DEPTH_COMPONENT32F:C===bs&&(j=i.DEPTH_COMPONENT16),j}function x(U,C){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==we&&U.minFilter!==tn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function M(U){let C=new WeakRef(U);n.get(U).__ref=C,p.add(C),v.register(U,C,C)}function b(U){let C=n.get(U).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function A(U){P(U.target)}function R(U){D(U.target)}function P(U){U.removeEventListener("dispose",A),b(U),V(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&m.delete(U)}function D(U){U.removeEventListener("dispose",R),b(U),H(U)}function O(){for(let U of p){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):P(C))}p.clear(),m.clear()}function V(U){let C=n.get(U);if(C.__webglInit===void 0)return;let j=U.source,dt=f.get(j);if(dt){let ot=dt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&F(U),Object.keys(dt).length===0&&f.delete(j)}n.remove(U)}function F(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let j=U.source,dt=f.get(j);delete dt[C.__cacheKey],a.memory.textures--}function H(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=U.depthTexture;if(j&&j.renderTarget===U&&P(j),U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let yt=0;yt<C.__webglFramebuffer[ot].length;yt++)i.deleteFramebuffer(C.__webglFramebuffer[ot][yt]);else i.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[ot]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let dt=U.textures;for(let ot=0,yt=dt.length;ot<yt;ot++){let vt=n.get(dt[ot]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(dt[ot])}n.remove(U)}let W=0;function I(){W=0}function q(){return W}function k(U){W=U}function N(){let U=W;return U>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,U}function z(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function B(U,C){let j=n.get(U);if(U.isVideoTexture&&ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let dt=U.image;if(dt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(j,U,C);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function $(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){Mt(j,U,C);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function Y(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){Mt(j,U,C);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function J(U,C){let j=n.get(U);if(U.version>0&&j.__version!==U.version){It(j,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}let tt={[pa]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},ht={[we]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[jl]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[lu]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},lt={[du]:i.NEVER,[cc]:i.ALWAYS,[fu]:i.LESS,[oc]:i.LEQUAL,[pu]:i.EQUAL,[lc]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function pt(U,C){let j=C.magFilter,dt=C.minFilter;if(C.type===_n&&C.format!==Bn&&C.format!==Vn&&t.has("OES_texture_float_linear")===!1&&((j!==we||dt!==we&&dt!==Za)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=we,dt=dt!==we&&dt!==tn&&C.mipmaps.length>0?Za:we),i.texParameteri(U,i.TEXTURE_WRAP_S,tt[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,tt[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,tt[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ht[j]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ht[dt]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===we||C.minFilter!==jl&&C.minFilter!==ni||C.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function mt(U,C){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",A),M(C));let dt=C.source,ot=f.get(dt);ot===void 0&&(ot={},f.set(dt,ot));let yt=z(C);if(yt!==U.__cacheKey){ot[yt]===void 0&&(ot[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ot[yt].usedTimes++;let vt=ot[U.__cacheKey];vt!==void 0&&(ot[U.__cacheKey].usedTimes--,vt.usedTimes===0&&F(C)),U.__cacheKey=yt,U.__webglTexture=ot[yt].texture}return j}function ft(U,C,j){return Math.floor(Math.floor(U/j)/C)}function it(U,C,j,dt){let yt=U.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,j,dt,C.data);else{yt.sort((Pt,G)=>Pt.start-G.start);let vt=0;for(let Pt=1;Pt<yt.length;Pt++){let G=yt[vt],st=yt[Pt],ut=G.start+G.count,gt=ft(st.start,C.width,4),wt=ft(G.start,C.width,4);st.start<=ut+1&&gt===wt&&ft(st.start+st.count-1,C.width,4)===gt?G.count=Math.max(G.count,st.start+st.count-G.start):(++vt,yt[vt]=st)}yt.length=vt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Pt=0,G=yt.length;Pt<G;Pt++){let st=yt[Pt],ut=Math.floor(st.start/4),gt=Math.ceil(st.count/4),wt=ut%C.width,Tt=Math.floor(ut/C.width),Vt=gt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,Vt,ct,j,dt,C.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Mt(U,C,j){let dt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(dt=i.TEXTURE_3D);let ot=mt(U,C),yt=C.source;e.bindTexture(dt,U.__webglTexture,i.TEXTURE0+j);let vt=n.get(yt);if(yt.version!==vt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ct=ne.getPrimaries(ne.workingColorSpace),Zt=C.colorSpace===In?null:ne.getPrimaries(C.colorSpace),Ft=C.colorSpace===In||ct===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let at=w(C.image,!1,s.maxTextureSize);at=Bt(C,at);let xt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),G=_(C.internalFormat,xt,Pt,C.normalized,C.colorSpace,C.isVideoTexture);pt(dt,C);let st,ut=C.mipmaps,gt=C.isVideoTexture!==!0,wt=vt.__version===void 0||ot===!0,Tt=yt.dataReady,Vt=x(C,at);if(C.isDepthTexture)G=u(C.format===Vn,C.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,G,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,G,at.width,at.height,0,xt,Pt,null));else if(C.isDataTexture)if(ut.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Vt,G,ut[0].width,ut[0].height);for(let ct=0,Zt=ut.length;ct<Zt;ct++)st=ut[ct],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,st.width,st.height,xt,Pt,st.data):e.texImage2D(i.TEXTURE_2D,ct,G,st.width,st.height,0,xt,Pt,st.data);C.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,Vt,G,at.width,at.height),Tt&&it(C,at,xt,Pt)):e.texImage2D(i.TEXTURE_2D,0,G,at.width,at.height,0,xt,Pt,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,G,ut[0].width,ut[0].height,at.depth);for(let ct=0,Zt=ut.length;ct<Zt;ct++)if(st=ut[ct],C.format!==Cn)if(xt!==null)if(gt){if(Tt)if(C.layerUpdates.size>0){let Ft=xc(st.width,st.height,C.format,C.type);for(let At of C.layerUpdates){let Dt=st.data.subarray(At*Ft/st.data.BYTES_PER_ELEMENT,(At+1)*Ft/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,st.width,st.height,1,xt,Dt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,st.width,st.height,at.depth,xt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,G,st.width,st.height,at.depth,0,st.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,st.width,st.height,at.depth,xt,Pt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,G,st.width,st.height,at.depth,0,xt,Pt,st.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Vt,G,ut[0].width,ut[0].height);for(let ct=0,Zt=ut.length;ct<Zt;ct++)st=ut[ct],C.format!==Cn?xt!==null?gt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,st.width,st.height,xt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,G,st.width,st.height,0,st.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,st.width,st.height,xt,Pt,st.data):e.texImage2D(i.TEXTURE_2D,ct,G,st.width,st.height,0,xt,Pt,st.data)}else if(C.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,G,at.width,at.height,at.depth),Tt)if(C.layerUpdates.size>0){let ct=xc(at.width,at.height,C.format,C.type);for(let Zt of C.layerUpdates){let Ft=at.data.subarray(Zt*ct/at.data.BYTES_PER_ELEMENT,(Zt+1)*ct/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,at.width,at.height,1,xt,Pt,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Pt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,at.width,at.height,at.depth,0,xt,Pt,at.data);else if(C.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,Vt,G,at.width,at.height,at.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Pt,at.data)):e.texImage3D(i.TEXTURE_3D,0,G,at.width,at.height,at.depth,0,xt,Pt,at.data);else if(C.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,Vt,G,at.width,at.height);else{let ct=at.width,Zt=at.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,G,ct,Zt,0,xt,Pt,null),ct>>=1,Zt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ct){ct.appendChild(at),m.add(C),ct.onpaint=Dt=>{let se=Dt.changedElements;for(let en of m)se.includes(en.image)&&(en.needsUpdate=!0)},ct.requestPaint();return}let Zt;try{Zt=ct.getElementImageDefaultSize(at)}catch(Dt){if(Dt.name!=="InvalidStateError")throw Dt;ct.requestPaint();return}let Ft=Math.ceil(Zt.width),At=Math.ceil(Zt.height);if(Ft===0||At===0)return;(wt||U.__width!==Ft||U.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,At,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ft,U.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Ft,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&wt){let ct=zt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Vt,G,ct.width,ct.height)}for(let ct=0,Zt=ut.length;ct<Zt;ct++)st=ut[ct],gt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt,Pt,st):e.texImage2D(i.TEXTURE_2D,ct,G,xt,Pt,st);C.generateMipmaps=!1}else if(gt){if(wt){let ct=zt(at);e.texStorage2D(i.TEXTURE_2D,Vt,G,ct.width,ct.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,at)}else e.texImage2D(i.TEXTURE_2D,0,G,xt,Pt,at);S(C)&&C.mipmapsAutoUpdate===!0&&T(dt),vt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function It(U,C,j){if(C.image.length!==6)return;let dt=mt(U,C),ot=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+j);let yt=n.get(ot);if(ot.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);let vt=ne.getPrimaries(ne.workingColorSpace),rt=C.colorSpace===In?null:ne.getPrimaries(C.colorSpace),at=C.colorSpace===In||vt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let xt=C.isCompressedTexture||C.image[0].isCompressedTexture,Pt=C.image[0]&&C.image[0].isDataTexture,G=[];for(let At=0;At<6;At++)!xt&&!Pt?G[At]=w(C.image[At],!0,s.maxCubemapSize):G[At]=Pt?C.image[At].image:C.image[At],G[At]=Bt(C,G[At]);let st=G[0],ut=r.convert(C.format,C.colorSpace),gt=r.convert(C.type),wt=_(C.internalFormat,ut,gt,C.normalized,C.colorSpace),Tt=C.isVideoTexture!==!0,Vt=yt.__version===void 0||dt===!0,ct=ot.dataReady,Zt=x(C,st);pt(i.TEXTURE_CUBE_MAP,C);let Ft;if(C.isDepthTexture){if(wt=u(C.format===Vn,C.type),Vt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,st.width,st.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,st.width,st.height,0,ut,gt,null)}else if(xt){Tt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,wt,st.width,st.height);for(let At=0;At<6;At++){Ft=G[At].mipmaps;for(let Dt=0;Dt<Ft.length;Dt++){let se=Ft[Dt];C.format!==Cn?ut!==null?Tt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt,0,0,se.width,se.height,ut,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt,wt,se.width,se.height,0,se.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt,0,0,se.width,se.height,ut,gt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt,wt,se.width,se.height,0,ut,gt,se.data)}}}else{if(Ft=C.mipmaps,Tt&&Vt){Ft.length>0&&Zt++;let At=zt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,G[At].width,G[At].height,ut,gt,G[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,G[At].width,G[At].height,0,ut,gt,G[At].data);for(let Dt=0;Dt<Ft.length;Dt++){let en=Ft[Dt].image[At].image;Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt+1,0,0,en.width,en.height,ut,gt,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt+1,wt,en.width,en.height,0,ut,gt,en.data)}}else{Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ut,gt,G[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,ut,gt,G[At]);for(let Dt=0;Dt<Ft.length;Dt++){let se=Ft[Dt];Tt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt+1,0,0,ut,gt,se.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt+1,wt,ut,gt,se.image[At])}}}S(C)&&C.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),yt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ct(U,C,j,dt,ot,yt){let vt=r.convert(j.format,j.colorSpace),rt=r.convert(j.type),at=_(j.internalFormat,vt,rt,j.normalized,j.colorSpace),xt=n.get(C),Pt=n.get(j);if(Pt.__renderTarget=C,!xt.__hasExternalTextures){let G=Math.max(1,C.width>>yt),st=Math.max(1,C.height>>yt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,yt,at,G,st,C.depth,0,vt,rt,null):e.texImage2D(ot,yt,at,G,st,0,vt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),_t(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ot,Pt.__webglTexture,0,Yt(C)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ot,Pt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(U,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let dt=C.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,yt=u(C.stencilBuffer,ot),vt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),yt,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),yt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,yt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,U)}else{let dt=C.textures;for(let ot=0;ot<dt.length;ot++){let yt=dt[ot],vt=r.convert(yt.format,yt.colorSpace),rt=r.convert(yt.type),at=_(yt.internalFormat,vt,rt,yt.normalized,yt.colorSpace);_t(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),at,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),at,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,at,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(U,C,j){let dt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(C.depthTexture);ot.__renderTarget=C;let yt=dt?C.depthTexture.image[0]:C.depthTexture.image;(!ot.__webglTexture||yt.width!==C.width||yt.height!==C.height)&&(yt.width=C.width,yt.height=C.height,C.depthTexture.needsUpdate=!0),dt?J(C.depthTexture,0):B(C.depthTexture,0);let vt=ot.__webglTexture,rt=Yt(C),at=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,xt=C.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Bn)_t(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,at,vt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,at,vt,0);else if(C.depthTexture.format===Vn)_t(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,at,vt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,at,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(U){let C=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let dt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),dt){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=dt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let dt=0;dt<6;dt++)Ht(C.__webglFramebuffer[dt],U,dt);else U.texture.mipmaps.length>0?Ht(C.__webglFramebuffer[0],U,0):Ht(C.__webglFramebuffer,U,0);else if(j){C.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[dt]),C.__webglDepthbuffer[dt]===void 0)C.__webglDepthbuffer[dt]=i.createRenderbuffer(),jt(C.__webglDepthbuffer[dt],U,!1);else{let ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,yt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),jt(C.__webglDepthbuffer,U,!1);else{let ot=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(U,C,j){let dt=n.get(U);C!==void 0&&Ct(dt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&ye(U)}function me(U){let C=U.texture,j=n.get(U),dt=n.get(C);U.addEventListener("dispose",R),M(U);let ot=U.textures,yt=U.isWebGLCubeRenderTarget===!0,vt=ot.length>1;if(vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=C.version,a.memory.textures++),yt){j.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0){j.__webglFramebuffer[rt]=[];for(let at=0;at<C.mipmaps.length;at++)j.__webglFramebuffer[rt][at]=i.createFramebuffer()}else j.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let rt=0;rt<C.mipmaps.length;rt++)j.__webglFramebuffer[rt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(vt)for(let rt=0,at=ot.length;rt<at;rt++){let xt=n.get(ot[rt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&_t(U)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];j.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[rt]);let xt=r.convert(at.format,at.colorSpace),Pt=r.convert(at.type),G=_(at.internalFormat,xt,Pt,at.normalized,at.colorSpace,U.isXRRenderTarget===!0),st=Yt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,G,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,j.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(j.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,C);for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)Ct(j.__webglFramebuffer[rt][at],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Ct(j.__webglFramebuffer[rt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(C)?T(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let rt=0,at=ot.length;rt<at;rt++){let xt=ot[rt],Pt=n.get(xt),G=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(G=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Pt.__webglTexture),pt(G,xt),Ct(j.__webglFramebuffer,U,xt,i.COLOR_ATTACHMENT0+rt,G,0),S(xt)&&T(G)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(rt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,dt.__webglTexture),pt(rt,C),C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)Ct(j.__webglFramebuffer[at],U,C,i.COLOR_ATTACHMENT0,rt,at);else Ct(j.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,rt,0);S(C)?T(rt):C.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&ye(U)}function Z(U){let C=U.textures;for(let j=0,dt=C.length;j<dt;j++){let ot=C[j];if(S(ot)&&ot.mipmapsAutoUpdate===!0){let yt=E(U),vt=n.get(ot).__webglTexture;e.bindTexture(yt,vt),T(yt),e.unbindTexture()}}}let oe=[];function qt(U){if(U.samples>0){if(_t(U)===!1){let C=U.textures,j=U.width,dt=U.height,ot=i.COLOR_BUFFER_BIT,yt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(U),rt=C.length>1;if(rt)for(let xt=0;xt<C.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<C.length;xt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Pt=n.get(C[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,j,dt,0,0,j,dt,ot,i.NEAREST),l===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+xt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&oe.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let xt=0;xt<C.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let Pt=n.get(C[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Yt(U){return Math.min(s.maxSamples,U.samples)}function _t(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ge(U){let C=a.render.frame;d.get(U)!==C&&(d.set(U,C),U.update())}function Bt(U,C){let j=U.colorSpace,dt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Gs&&j!==In&&(ne.getTransfer(j)===de?(dt!==Cn||ot!==dn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",j)),C}function zt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.getTextureUnits=q,this.setTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=pe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=_t,this.dispose=O}function Lx(i,t){function e(n,s=In){let r,a=ne.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===tc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===pr||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===So||n===bo||n===wo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Eo||n===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Io||n===mr||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,m=null,c=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Lc,y={},w=e.getContextAttributes(),S=null,T=null,E=[],_=[],u=new ee,x=null,M=null,b=new Qe;b.viewport=new re;let A=new Qe;A.viewport=new re;let R=[b,A],P=new Va,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let B=E[z];return B===void 0&&(B=new gs,E[z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(z){let B=E[z];return B===void 0&&(B=new gs,E[z]=B),B.getGripSpace()},this.getHand=function(z){let B=E[z];return B===void 0&&(B=new gs,E[z]=B),B.getHandSpace()};function V(z){let B=_.indexOf(z.inputSource);if(B===-1)return;let $=E[B];$!==void 0&&($.update(z.inputSource,z.frame,h||a),$.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let z=0;z<E.length;z++){let B=_[z];B!==null&&(_[z]=null,E[z].disconnect(B))}D=null,O=null,g.reset();for(let z in y)delete y[z];if(t.setRenderTarget(S),f=null,c=null,m=null,s=null,T=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(u.width,u.height,!1),M!==null){let z=M.camera;z.fov=M.fov,z.zoom=M.zoom,z.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),w.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Y=null,J=null;w.depth&&(J=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=w.stencil?Vn:Bn,Y=w.stencil?Hi:En);let tt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};m=this.getBinding(),c=m.createProjectionLayer(tt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),T=new hn(c.textureWidth,c.textureHeight,{format:Cn,type:dn,depthTexture:new ti(c.textureWidth,c.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new hn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(z){for(let B=0;B<z.removed.length;B++){let $=z.removed[B],Y=_.indexOf($);Y>=0&&(_[Y]=null,E[Y].disconnect($))}for(let B=0;B<z.added.length;B++){let $=z.added[B],Y=_.indexOf($);if(Y===-1){for(let tt=0;tt<E.length;tt++)if(tt>=_.length){_.push($),Y=tt;break}else if(_[tt]===null){_[tt]=$,Y=tt;break}if(Y===-1)break}let J=E[Y];J&&J.connect($)}}function W(z,B){B===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(B.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let B=z.near,$=z.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&($=g.depthFar)),P.near=A.near=b.near=B,P.far=A.far=b.far=$,(D!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=z.layers.mask|6,b.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Y=z.parent,J=P.cameras;W(P,Y);for(let tt=0;tt<J.length;tt++)W(J[tt],Y);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),M===null&&z.isPerspectiveCamera&&(M={camera:z,fov:z.fov,zoom:z.zoom}),I(z,P,Y)};function I(z,B,$){$===null?z.matrix.copy(B.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(B.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=xa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(z){l=z,c!==null&&(c.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(z){return y[z]};let q=null;function k(z,B){if(d=B.getViewerPose(h||a),p=B,d!==null){let $=d.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Y=!1;$.length!==P.cameras.length&&(P.cameras.length=0,Y=!0);for(let lt=0;lt<$.length;lt++){let pt=$[lt],mt=null;if(f!==null)mt=f.getViewport(pt);else{let it=m.getViewSubImage(c,pt);mt=it.viewport,lt===0&&(t.setRenderTargetTextures(T,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(T))}let ft=R[lt];ft===void 0&&(ft=new Qe,ft.layers.enable(lt),ft.viewport=new re,R[lt]=ft),ft.matrix.fromArray(pt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(pt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(mt.x,mt.y,mt.width,mt.height),lt===0&&(P.matrix.copy(ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Y===!0&&P.cameras.push(ft)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let lt=m.getDepthInformation($[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,s.renderState)}if(J&&J.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let lt=0;lt<$.length;lt++){let pt=$[lt].camera;if(pt){let mt=y[pt];mt||(mt=new nr,y[pt]=mt);let ft=m.getCameraImage(pt);mt.sourceTexture=ft}}}}for(let $=0;$<E.length;$++){let Y=_[$],J=E[$];Y!==null&&J!==void 0&&J.update(Y,B,h||a)}q&&q(z,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let N=new Yu;N.setAnimationLoop(k),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}},Ux=new fe,id=new Xt;id.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function n(g,y){y.color.getRGB(g.fogColor.value,pc(i)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function s(g,y,w,S,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),m(g,y)):y.isMeshPhongMaterial?(r(g,y),d(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),c(g,y),y.isMeshPhysicalMaterial&&f(g,y,T)):y.isMeshMatcapMaterial?(r(g,y),p(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),v(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(a(g,y),y.isLineDashedMaterial&&o(g,y)):y.isPointsMaterial?l(g,y,w,S):y.isSpriteMaterial?h(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,e(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===Le&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,e(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===Le&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,e(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,e(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let w=t.get(y),S=w.envMap,T=w.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(id),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,g.aoMapTransform))}function a(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform))}function o(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function l(g,y,w,S){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*w,g.scale.value=S*.5,y.map&&(g.map.value=y.map,e(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function h(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function d(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function m(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function c(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function f(g,y,w){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Le&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,y){y.matcap&&(g.matcap.value=y.matcap)}function v(g,y){let w=t.get(y).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={};function a(w,S){let T=S.program;n.uniformBlockBinding(w,T,s[w.id])}function o(w,S){let T=s[w.id];T===void 0&&(p(w),T=l(w),s[w.id]=T,w.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(w,E);let _=t.render.frame;r[w.id]!==_&&(h(w),r[w.id]=_)}function l(w){let S=i.createBuffer(),T=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(w){let S=s[w.id],T=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,u=T.length;_<u;_++){let x=T[_];if(Array.isArray(x))for(let M=0,b=x.length;M<b;M++)d(x[M],_,M,E);else d(x,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,S,T,E){if(c(w,S,T,E)===!0){let _=w.__offset,u=w.value;if(Array.isArray(u)){let x=0;for(let M=0;M<u.length;M++){let b=u[M],A=v(b,!0);m(b,w.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,w.__data)}}function m(w,S,T){typeof w=="number"||typeof w=="boolean"?S[T]=w:w.isMatrix3?(S[T]=w.elements[0],S[T+1]=w.elements[1],S[T+2]=w.elements[2],S[T+3]=0,S[T+4]=w.elements[3],S[T+5]=w.elements[4],S[T+6]=w.elements[5],S[T+7]=0,S[T+8]=w.elements[6],S[T+9]=w.elements[7],S[T+10]=w.elements[8],S[T+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-T),T):w.toArray(S,T)}function c(w,S,T,E){let _=w.value,u=S+"_"+T;if(Array.isArray(_)){E[u]===void 0&&(E[u]=[]);let x=E[u],M=!1;for(let b=0;b<_.length;b++)f(_[b],x,b)===!0&&(M=!0);return M}return f(_,E,u)}function f(w,S,T){if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:ArrayBuffer.isView(w)?S[T]=w.slice():S[T]=w.clone(),!0;{let E=S[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function p(w){let S=w.uniforms,T=0,E=16;for(let u=0,x=S.length;u<x;u++){let M=Array.isArray(S[u])?S[u]:[S[u]];for(let b=0,A=M.length;b<A;b++){let R=M[b],P=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(S[u])||Array.isArray(R.value),O=T;for(let F=0,H=P.length;F<H;F++){let W=P[F],I=v(W,D),q=T%E,k=q%I.boundary,N=q+k;T+=k,N!==0&&E-N<I.storage&&(T+=E-N),F===0&&(O=T),T+=I.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((T-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}let _=T%E;return _>0&&(T+=E-_),w.__size=T,w.__cache={},this}function v(w,S){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=16,T.storage=48):w.isMatrix4?(T.boundary=16,T.storage=64):w.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(w){let S=w.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function y(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:y}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function zx(){return Gn===null&&(Gn=new Sa(Bx,16,16,Si,Rn),Gn.name="DFG_LUT",Gn.minFilter=tn,Gn.magFilter=tn,Gn.wrapS=Fn,Gn.wrapT=Fn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Bo=class{constructor(t={}){let{canvas:e=_u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:c=!1,outputBufferType:f=dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([to,Qa,ja]),y=new Set([dn,En,bs,Hi,Ka,Ja]),w=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,u=[],x=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,R=null,P=null,D=null,O=null;this._outputColorSpace=je;let V=0,F=0,H=null,W=-1,I=null,q=new re,k=new re,N=null,z=new Qt(0),B=0,$=e.width,Y=e.height,J=1,tt=null,ht=null,lt=new re(0,0,$,Y),pt=new re(0,0,$,Y),mt=!1,ft=new ki,it=new ba,Mt=!1,It=!1,Ct=new fe,jt=new K,Ht=new re,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return H===null?J:1}let Z=n;function oe(L,X){return e.getContext(L,X)}let qt,Yt,_t,ge,Bt,zt,U,C,j,dt,ot,yt,vt,rt,at,xt,Pt,G,st,ut,gt,wt,Tt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),Z===null){let X="webgl2";if(Z=oe(X,L),Z===null)throw oe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(L){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Wt("WebGLRenderer: "+L.message),L}function Vt(){qt=new Km(Z),qt.init(),gt=new Lx(Z,qt),Yt=new zm(Z,qt,t,gt),_t=new Ix(Z,qt),Yt.reversedDepthBuffer&&c&&_t.buffers.depth.setReversed(!0),P=Z.createFramebuffer(),D=Z.createFramebuffer(),O=Z.createFramebuffer(),ge=new Qm(Z),Bt=new gx,zt=new Px(Z,qt,_t,Bt,Yt,gt,ge),U=new $m(b),C=new jf(Z),wt=new Om(Z,C),j=new Jm(Z,C,ge,wt),dt=new eg(Z,j,C,wt,ge),G=new tg(Z,Yt,zt),at=new km(Bt),ot=new mx(b,U,qt,Yt,wt,at),yt=new Fx(b,Bt),vt=new _x,rt=new wx(qt),Pt=new Fm(b,U,_t,dt,p,l),xt=new Cx(b,dt,Yt),Tt=new Ox(Z,ge,Yt,_t),st=new Bm(Z,qt,ge),ut=new jm(Z,qt,ge),ge.programs=ot.programs,b.capabilities=Yt,b.extensions=qt,b.properties=Bt,b.renderLists=vt,b.shadowMap=xt,b.state=_t,b.info=ge}v!==dn&&(M=new ig(v,e.width,e.height,o,s,r));let ct=new Dc(b,Z);this.xr=ct,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=qt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=qt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(L){L===void 0||L===J||(J=L,this.setSize($,Y,!1))},this.getSize=function(L){return L.set($,Y)},this.setSize=function(L,X,nt=!0){if(ct.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=L,Y=X,e.width=Math.floor(L*J),e.height=Math.floor(X*J),nt===!0&&(e.style.width=L+"px",e.style.height=X+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set($*J,Y*J).floor()},this.setDrawingBufferSize=function(L,X,nt){$=L,Y=X,J=nt,e.width=Math.floor(L*nt),e.height=Math.floor(X*nt),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(v===dn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(lt)},this.setViewport=function(L,X,nt,Q){L.isVector4?lt.set(L.x,L.y,L.z,L.w):lt.set(L,X,nt,Q),_t.viewport(q.copy(lt).multiplyScalar(me()).round())},this.getScissor=function(L){return L.copy(pt)},this.setScissor=function(L,X,nt,Q){L.isVector4?pt.set(L.x,L.y,L.z,L.w):pt.set(L,X,nt,Q),_t.scissor(k.copy(pt).multiplyScalar(me()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(L){_t.setScissorTest(mt=L)},this.setOpaqueSort=function(L){tt=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,nt=!0){let Q=0;if(L){let et=!1;if(H!==null){let St=H.texture.format;et=g.has(St)}if(et){let St=H.texture.type,Lt=y.has(St),bt=Pt.getClearColor(),Et=Pt.getClearAlpha(),Ot=bt.r,kt=bt.g,$t=bt.b;Lt?(w[0]=Ot,w[1]=kt,w[2]=$t,w[3]=Et,Z.clearBufferuiv(Z.COLOR,0,w)):(S[0]=Ot,S[1]=kt,S[2]=$t,S[3]=Et,Z.clearBufferiv(Z.COLOR,0,S))}else Q|=Z.COLOR_BUFFER_BIT}X&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),M!==null&&M.dispose(),Pt.dispose(),vt.dispose(),rt.dispose(),zt.dispose(),Bt.dispose(),U.dispose(),dt.dispose(),j.dispose(),wt.dispose(),Tt.dispose(),ot.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yi),ct.removeEventListener("sessionend",Zi),Ue.stop()};function Zt(L){L.preventDefault(),dc("WebGLRenderer: Context Lost."),A=!0}function Ft(){dc("WebGLRenderer: Context Restored."),A=!1;let L=ge.autoReset,X=xt.enabled,nt=xt.autoUpdate,Q=xt.needsUpdate,et=xt.type;Vt(),ge.autoReset=L,xt.enabled=X,xt.autoUpdate=nt,xt.needsUpdate=Q,xt.type=et}function At(L){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Dt(L){let X=L.target;X.removeEventListener("dispose",Dt),se(X)}function se(L){en(L),Bt.remove(L)}function en(L){let X=Bt.get(L).programs;X!==void 0&&(X.forEach(function(nt){ot.releaseProgram(nt)}),(L.isShaderMaterial||L.isNodeMaterial)&&ot.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,nt,Q,et,St){X===null&&(X=ye);let Lt=et.isMesh&&et.matrixWorld.determinantAffine()<0,bt=Us(L,X,nt,Q,et);_t.setMaterial(Q,Lt);let Et=nt.index,Ot=1;if(Q.wireframe===!0){if(Et=j.getWireframeAttribute(nt),Et===void 0)return;Ot=2}let kt=nt.drawRange,$t=nt.attributes.position,Nt=kt.start*Ot,Jt=(kt.start+kt.count)*Ot;St!==null&&(Nt=Math.max(Nt,St.start*Ot),Jt=Math.min(Jt,(St.start+St.count)*Ot)),Et!==null?(Nt=Math.max(Nt,0),Jt=Math.min(Jt,Et.count)):$t!=null&&(Nt=Math.max(Nt,0),Jt=Math.min(Jt,$t.count));let Se=Jt-Nt;if(Se<0||Se===1/0)return;wt.setup(et,Q,bt,nt,Et);let ue,xe=st;if(Et!==null&&(ue=C.get(Et),xe=ut,xe.setIndex(ue)),et.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*me()),xe.setMode(Z.LINES)):xe.setMode(Z.TRIANGLES);else if(et.isLine){let Xe=Q.linewidth;Xe===void 0&&(Xe=1),_t.setLineWidth(Xe*me()),et.isLineSegments?xe.setMode(Z.LINES):et.isLineLoop?xe.setMode(Z.LINE_LOOP):xe.setMode(Z.LINE_STRIP)}else et.isPoints?xe.setMode(Z.POINTS):et.isSprite&&xe.setMode(Z.TRIANGLES);if(et.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))xe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Xe=et._multiDrawStarts,Ut=et._multiDrawCounts,Je=et._multiDrawCount,he=Et?C.get(Et).bytesPerElement:1,Li=Bt.get(Q).currentProgram.getUniforms();for(let qe=0;qe<Je;qe++)Li.setValue(Z,"_gl_DrawID",qe),xe.render(Xe[qe]/he,Ut[qe])}else if(et.isInstancedMesh)xe.renderInstances(Nt,Se,et.count);else if(nt.isInstancedBufferGeometry){let Xe=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ut=Math.min(nt.instanceCount,Xe);xe.renderInstances(Nt,Se,Ut)}else xe.render(Nt,Se)};function ce(L,X,nt,Q){R!==null&&L.isNodeMaterial&&R.setObject(Q,L),Mt===!0&&at.setState(L,nt,!1),L.transparent===!0&&L.side===ze&&L.forceSinglePass===!1?(L.side=Le,L.needsUpdate=!0,Pi(L,X,Q),L.side=vi,L.needsUpdate=!0,Pi(L,X,Q),L.side=ze):Pi(L,X,Q)}this.compile=function(L,X,nt=null){nt===null&&(nt=L),R!==null&&R.renderStart(L,X,nt),_=rt.get(nt),_.init(X),x.push(_),nt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(_.pushLight(et),et.castShadow&&_.pushShadow(et))}),L!==nt&&L.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(_.pushLight(et),et.castShadow&&_.pushShadow(et))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),It=this.localClippingEnabled,Mt=at.init(this.clippingPlanes,It),Mt===!0&&at.setGlobalState(this.clippingPlanes,X),R!==null&&xt.render(_.state.shadowsArray,nt,X);let Q=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let St=et.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let bt=St[Lt];ce(bt,nt,X,et),Q.add(bt)}else ce(St,nt,X,et),Q.add(St)}),_=x.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(L,X,nt=null){let Q=this.compile(L,X,nt);return new Promise(et=>{function St(){if(Q.forEach(function(Lt){let Et=Bt.get(Lt).currentProgram;(Et===void 0||Et.isReady())&&Q.delete(Lt)}),Q.size===0){et(L);return}setTimeout(St,10)}qt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ci=null;function qi(L){Ci&&Ci(L)}function Yi(){Ue.stop()}function Zi(){Ue.start()}let Ue=new Yu;Ue.setAnimationLoop(qi),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(L){Ci=L,ct.setAnimationLoop(L),L===null?Ue.stop():Ue.start()},ct.addEventListener("sessionstart",Yi),ct.addEventListener("sessionend",Zi),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(L,X);let nt=ct.enabled===!0&&ct.isPresenting===!0,Q=M!==null&&(H===null||nt)&&M.begin(b,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,X,H),_=rt.get(L,x.length),_.init(X),_.state.textureUnits=zt.getTextureUnits(),x.push(_),Ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?it.setFromArrayCamera(X):ft.setFromProjectionMatrix(Ct,xn,X.reversedDepth),It=this.localClippingEnabled,Mt=at.init(this.clippingPlanes,It),E=vt.get(L,u.length),E.init(),u.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Lt=b.xr.getDepthSensingMesh();Lt!==null&&an(Lt,X,-1/0,b.sortObjects)}an(L,X,0,b.sortObjects),E.finish(),R!==null&&R.updateLights(_.state.lightsArray),b.sortObjects===!0&&E.sort(tt,ht),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&Pt.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&at.beginShadows();let et=_.state.shadowsArray;if(xt.render(et,L,X),Mt===!0&&at.endShadows(),(Q&&M.hasRenderPass())===!1){let Lt=E.opaque,bt=E.transmissive;if(_.setupLights(),X.isArrayCamera){let Et=X.cameras;if(bt.length>0)for(let Ot=0,kt=Et.length;Ot<kt;Ot++){let $t=Et[Ot];$i(Lt,bt,L,$t)}pe&&Pt.render(L);for(let Ot=0,kt=Et.length;Ot<kt;Ot++){let $t=Et[Ot];on(E,L,$t,$t.viewport)}}else bt.length>0&&$i(Lt,bt,L,X),pe&&Pt.render(L),on(E,L,X)}H!==null&&F===0&&(zt.updateMultisampleRenderTarget(H),zt.updateRenderTargetMipmap(H)),Q&&M.end(b),L.isScene===!0&&L.onAfterRender(b,L,X),wt.resetDefaultState(),W=-1,I=null,x.pop(),x.length>0?(_=x[x.length-1],zt.setTextureUnits(_.state.textureUnits),Mt===!0&&at.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,u.pop(),u.length>0?E=u[u.length-1]:E=null,R!==null&&R.renderEnd()};function an(L,X,nt,Q){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){let Lt=X.isArrayCamera?it:ft;if(!L.frustumCulled||L.intersectsFrustum(Lt)){Q&&Ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ct);let bt=dt.update(L),Et=L.material;Et.visible&&E.push(L,bt,Et,nt,Ht.z,null,X)}}else if(L.isMesh||L.isLine||L.isPoints){let Lt=X.isArrayCamera?it:ft;if(!L.frustumCulled||L.intersectsFrustum(Lt)){let bt=dt.update(L),Et=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ht.copy(L.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ht.copy(bt.boundingSphere.center)),Ht.applyMatrix4(L.matrixWorld).applyMatrix4(Ct)),Array.isArray(Et)){let Ot=bt.groups;for(let kt=0,$t=Ot.length;kt<$t;kt++){let Nt=Ot[kt],Jt=Et[Nt.materialIndex];Jt&&Jt.visible&&E.push(L,bt,Jt,nt,Ht.z,Nt,X)}}else Et.visible&&E.push(L,bt,Et,nt,Ht.z,null,X)}}}let St=L.children;for(let Lt=0,bt=St.length;Lt<bt;Lt++)an(St[Lt],X,nt,Q)}function on(L,X,nt,Q){let{opaque:et,transmissive:St,transparent:Lt}=L;_.setupLightsView(nt),Mt===!0&&at.setGlobalState(b.clippingPlanes,nt),Q&&_t.viewport(q.copy(Q)),et.length>0&&li(et,X,nt),St.length>0&&li(St,X,nt),Lt.length>0&&li(Lt,X,nt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function $i(L,X,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Q.id]===void 0){let Nt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:Nt?Rn:dn,minFilter:ni,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let St=_.state.transmissionRenderTarget[Q.id],Lt=Q.viewport||q;St.setSize(Lt.z*b.transmissionResolutionScale,Lt.w*b.transmissionResolutionScale);let bt=b.getRenderTarget(),Et=b.getActiveCubeFace(),Ot=b.getActiveMipmapLevel();b.setRenderTarget(St),b.getClearColor(z),B=b.getClearAlpha(),B<1&&b.setClearColor(16777215,.5),b.clear(),pe&&Pt.render(nt);let kt=b.toneMapping;b.toneMapping=kn;let $t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),Mt===!0&&at.setGlobalState(b.clippingPlanes,Q),li(L,nt,Q),zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Jt=0,Se=X.length;Jt<Se;Jt++){let ue=X[Jt],{object:xe,geometry:Xe,material:Ut,group:Je}=ue;if(Ut.side===ze&&xe.layers.test(Q.layers)){let he=Ut.side;Ut.side=Le,Ut.needsUpdate=!0,mn(xe,nt,Q,Xe,Ut,Je),Ut.side=he,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(zt.updateMultisampleRenderTarget(St),zt.updateRenderTargetMipmap(St))}b.setRenderTarget(bt,Et,Ot),b.setClearColor(z,B),$t!==void 0&&(Q.viewport=$t),b.toneMapping=kt}function li(L,X,nt){let Q=X.isScene===!0?X.overrideMaterial:null;for(let et=0,St=L.length;et<St;et++){let Lt=L[et],{object:bt,geometry:Et,group:Ot}=Lt,kt=Lt.material;kt.allowOverride===!0&&Q!==null&&(kt=Q),bt.layers.test(nt.layers)&&mn(bt,X,nt,Et,kt,Ot)}}function mn(L,X,nt,Q,et,St){R!==null&&et.isNodeMaterial&&R.setObject(L,et),L.onBeforeRender(b,X,nt,Q,et,St),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(b,X,nt,Q,L,St),et.transparent===!0&&et.side===ze&&et.forceSinglePass===!1?(et.side=Le,et.needsUpdate=!0,b.renderBufferDirect(nt,X,Q,et,L,St),et.side=vi,et.needsUpdate=!0,b.renderBufferDirect(nt,X,Q,et,L,St),et.side=ze):b.renderBufferDirect(nt,X,Q,et,L,St),L.onAfterRender(b,X,nt,Q,et,St)}function Ii(L){let X=0;for(let nt of L)nt.texture!==null&&X++;return X}function Pi(L,X,nt){X.isScene!==!0&&(X=ye);let Q=Bt.get(L),et=_.state.lights,St=_.state.shadowsArray,Lt=et.state.version,bt=ot.getParameters(L,et.state,St,X,nt,_.state.lightProbeGridArray),Et=ot.getProgramCacheKey(bt),Ot=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let kt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=U.get(L.envMap||Q.environment,kt),Q.envMapRotation=Q.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Ot===void 0&&(L.addEventListener("dispose",Dt),Ot=new Map,Q.programs=Ot,Q.programVariants=new Map);let $t=Ot.get(Et);if($t!==void 0){if(Q.currentProgram===$t&&Q.lightsStateVersion===Lt)return Ki(L,bt),$t}else bt.uniforms=ot.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,nt,bt),L.onBeforeCompile(bt,b),$t=ot.acquireProgram(bt,Et),Ot.set(Et,$t),Q.uniforms=bt.uniforms;let Nt=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Nt.clippingPlanes=at.uniform),Ki(L,bt),Q.needsLights=Cr(L),Q.lightsStateVersion=Lt,Q.needsLights&&(Nt.ambientLightColor.value=et.state.ambient,Nt.sunLights.value=et.state.sun,Nt.sunLightShadows.value=et.state.sunShadow,Nt.directionalLights.value=et.state.directional,Nt.directionalLightShadows.value=et.state.directionalShadow,Nt.spotLights.value=et.state.spot,Nt.spotLightShadows.value=et.state.spotShadow,Nt.rectAreaLights.value=et.state.rectArea,Nt.ltc_1.value=et.state.rectAreaLTC1,Nt.ltc_2.value=et.state.rectAreaLTC2,Nt.pointLights.value=et.state.point,Nt.pointLightShadows.value=et.state.pointShadow,Nt.hemisphereLights.value=et.state.hemi,Nt.sunShadowMatrix.value=et.state.sunShadowMatrix,Nt.sunShadowCascade.value=et.state.sunShadowCascade,Nt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Nt.spotLightMatrix.value=et.state.spotLightMatrix,Nt.spotLightMap.value=et.state.spotLightMap,Nt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Ii(_.state.lightProbeGridArray),Q.currentProgram=$t,Q.uniformsList=null,$t}function Ns(L,X,nt,Q,et){let St=Bt.get(L),Lt=St.currentProgram.id+","+Q+","+et,bt=St.programVariants.get(Lt);return bt===void 0?(bt=Pi(L,X,nt),St.programVariants.set(Lt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=Q,St.toneMapping=et),bt}function qn(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=ws.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Ki(L,X){let nt=Bt.get(L);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Us(L,X,nt,Q,et){X.isScene!==!0&&(X=ye),zt.resetTextureUnits();let St=X.fog,Lt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,bt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ne.workingColorSpace,Et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ot=U.get(Q.envMap||Lt,Et),kt=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,$t=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Nt=!!nt.morphAttributes.position,Jt=!!nt.morphAttributes.normal,Se=!!nt.morphAttributes.color,ue=kn;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ue=b.toneMapping);let xe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Xe=xe!==void 0?xe.length:0,Ut=Bt.get(Q),Je=_.state.lights;if(Mt===!0&&(It===!0||L!==I)){let ve=L===I&&Q.id===W;at.setState(Q,L,ve)}let he=!1,Li=!1;Q.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Je.state.version||et.isBatchedMesh&&Ut.batching===!1||!et.isBatchedMesh&&Ut.batching===!0||et.isBatchedMesh&&Ut.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ut.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ut.instancing===!1||!et.isInstancedMesh&&Ut.instancing===!0||et.isSkinnedMesh&&Ut.skinning===!1||!et.isSkinnedMesh&&Ut.skinning===!0||et.isInstancedMesh&&Ut.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ut.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ut.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ut.instancingMorph===!1&&et.morphTexture!==null||Ut.envMap!==Ot||Q.fog===!0&&Ut.fog!==St||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==kt||Ut.vertexTangents!==$t||Ut.morphTargets!==Nt||Ut.morphNormals!==Jt||Ut.morphColors!==Se||Ut.morphTargetsCount!==Xe||Ut.numLightProbeGrids!==Ii(_.state.lightProbeGridArray)?he=!0:(Ut.outputColorSpace!==bt||Ut.toneMapping!==ue)&&(Li=!0):(he=!0,Ut.__version=Q.version);let qe=Ut.currentProgram;(he===!0||Li===!0)&&(qe=Li===!0?Ns(Q,X,et,bt,ue):Pi(Q,X,et),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,qe,Ut));let Ir=!1,ci=!1,Di=!1,le=qe.getUniforms(),Ge=Ut.uniforms;if(_t.useProgram(qe.program)&&(Ir=!0,ci=!0,Di=!0),Q.id!==W&&(W=Q.id,ci=!0),Ir||I!==L){_t.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),le.setValue(Z,"projectionMatrix",L.projectionMatrix),le.setValue(Z,"viewMatrix",L.matrixWorldInverse);let Fe=le.map.cameraPosition;Fe!==void 0&&Fe.setValue(Z,jt.setFromMatrixPosition(L.matrixWorld)),Yt.logarithmicDepthBuffer&&le.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&le.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),I!==L&&(I=L,ci=!0,Di=!0)}if(Ut.needsLights&&(Je.state.sunShadowMap.length>0&&le.setValue(Z,"sunShadowMap",Je.state.sunShadowMap,zt),Je.state.directionalShadowMap.length>0&&le.setValue(Z,"directionalShadowMap",Je.state.directionalShadowMap,zt),Je.state.spotShadowMap.length>0&&le.setValue(Z,"spotShadowMap",Je.state.spotShadowMap,zt),Je.state.pointShadowMap.length>0&&le.setValue(Z,"pointShadowMap",Je.state.pointShadowMap,zt)),et.isSkinnedMesh){le.setOptional(Z,et,"bindMatrix"),le.setOptional(Z,et,"bindMatrixInverse");let ve=et.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),le.setValue(Z,"boneTexture",ve.boneTexture,zt))}et.isBatchedMesh&&(le.setOptional(Z,et,"batchingTexture"),le.setValue(Z,"batchingTexture",et._matricesTexture,zt),le.setOptional(Z,et,"batchingIdTexture"),le.setValue(Z,"batchingIdTexture",et._indirectTexture,zt),le.setOptional(Z,et,"batchingColorTexture"),et._colorsTexture!==null&&le.setValue(Z,"batchingColorTexture",et._colorsTexture,zt));let Mn=nt.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&G.update(et,nt,qe),(ci||Ut.receiveShadow!==et.receiveShadow)&&(Ut.receiveShadow=et.receiveShadow,le.setValue(Z,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=zx()),ci){if(le.setValue(Z,"toneMappingExposure",b.toneMappingExposure),Ut.needsLights&&Ji(Ge,Di),St&&Q.fog===!0&&yt.refreshFogUniforms(Ge,St),yt.refreshMaterialUniforms(Ge,Q,J,Y,_.state.transmissionRenderTarget[L.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ve=T,Fe=0;for(let Dn of _.state.lightProbeGridArray)Dn.texture!==null&&(ve.textures[Fe]=Dn.texture,ve.min[Fe]=Dn.boundingBox.min,ve.max[Fe]=Dn.boundingBox.max,ve.resolution[Fe]=Dn.resolution,ve.intensity[Fe]=Dn.intensity,Fe++);for(let Dn in ve)ve[Dn].length=Fe;Ge.probesSH.value=ve.textures,Ge.probesMin.value=ve.min,Ge.probesMax.value=ve.max,Ge.probesResolution.value=ve.resolution,Ge.probesIntensity.value=ve.intensity}ws.upload(Z,qn(Ut),Ge,zt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ws.upload(Z,qn(Ut),Ge,zt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&le.setValue(Z,"center",et.center),le.setValue(Z,"modelViewMatrix",et.modelViewMatrix),le.setValue(Z,"normalMatrix",et.normalMatrix),le.setValue(Z,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let ve=Q.uniformsGroups;for(let Fe=0,Dn=ve.length;Fe<Dn;Fe++){let fh=ve[Fe];Tt.update(fh,qe),Tt.bind(fh,qe)}}return qe}function Ji(L,X){L.ambientLightColor.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function Cr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,X,nt){let Q=Bt.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Bt.get(L.texture).__webglTexture=X,Bt.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let nt=Bt.get(L);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,nt=0){H=L,V=X,F=nt;let Q=null,et=!1,St=!1;if(L){let bt=Bt.get(L);if(bt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(Z.FRAMEBUFFER,bt.__webglFramebuffer),q.copy(L.viewport),k.copy(L.scissor),N=L.scissorTest,_t.viewport(q),_t.scissor(k),_t.setScissorTest(N),W=-1;return}else if(bt.__webglFramebuffer===void 0)zt.setupRenderTarget(L);else if(bt.__hasExternalTextures)zt.rebindTextures(L,Bt.get(L.texture).__webglTexture,Bt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let kt=L.depthTexture;if(bt.__boundDepthTexture!==kt){if(kt!==null&&Bt.has(kt)&&(L.width!==kt.image.width||L.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(L)}}let Et=L.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);let Ot=Bt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ot[X])?Q=Ot[X][nt]:Q=Ot[X],et=!0):L.samples>0&&zt.useMultisampledRTT(L)===!1?Q=Bt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ot)?Q=Ot[nt]:Q=Ot,q.copy(L.viewport),k.copy(L.scissor),N=L.scissorTest}else q.copy(lt).multiplyScalar(J).round(),k.copy(pt).multiplyScalar(J).round(),N=mt;if(nt!==0&&(Q=P),_t.bindFramebuffer(Z.FRAMEBUFFER,Q)&&_t.drawBuffers(L,Q),_t.viewport(q),_t.scissor(k),_t.setScissorTest(N),et){let bt=Bt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,nt)}else if(St){let bt=X;for(let Et=0;Et<L.textures.length;Et++){let Ot=Bt.get(L.textures[Et]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Et,Ot.__webglTexture,nt,bt)}}else if(L!==null&&nt!==0){let bt=Bt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,bt.__webglTexture,nt)}W=-1};function Ce(L){let X=Bt.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=Yt.textureFormatReadable(L.format),X.__typeReadable=Yt.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,nt,Q,et,St,Lt,bt=0){if(!(L&&L.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Bt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ot=_t.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,Et);try{let kt=L.textures[bt],$t=kt.format,Nt=kt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+bt);let Jt=Ce(kt);if(Jt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-Q&&nt>=0&&nt<=L.height-et&&Z.readPixels(X,nt,Q,et,gt.convert($t),gt.convert(Nt),St)}finally{_t.bindFramebuffer(Z.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(L,X,nt,Q,et,St,Lt,bt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Bt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Et=Et[Lt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(X>=0&&X<=L.width-Q&&nt>=0&&nt<=L.height-et){let Ot=_t.getBoundFramebuffer(Z.READ_FRAMEBUFFER);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,Et);let kt=L.textures[bt],$t=kt.format,Nt=kt.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+bt);let Jt=Ce(kt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.bufferData(Z.PIXEL_PACK_BUFFER,St.byteLength,Z.STREAM_READ),Z.readPixels(X,nt,Q,et,gt.convert($t),gt.convert(Nt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(Z.READ_FRAMEBUFFER,Ot);let ue=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await vu(Z,ue,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,St),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Se),Z.deleteSync(ue),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,nt=0){let Q=Math.pow(2,-nt),et=Math.floor(L.image.width*Q),St=Math.floor(L.image.height*Q),Lt=X!==null?X.x:0,bt=X!==null?X.y:0;zt.setTexture2D(L,0),_t.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,nt,0,0,Lt,bt,et,St),_t.unbindTexture()},this.copyTextureToTexture=function(L,X,nt=null,Q=null,et=0,St=0){let Lt,bt,Et,Ot,kt,$t,Nt,Jt,Se,ue=L.isCompressedTexture?L.mipmaps[St]:L.image;if(nt!==null)Lt=nt.max.x-nt.min.x,bt=nt.max.y-nt.min.y,Et=nt.isBox3?nt.max.z-nt.min.z:1,Ot=nt.min.x,kt=nt.min.y,$t=nt.isBox3?nt.min.z:0;else{let le=Math.pow(2,-et);Lt=Math.floor(L.width*le),bt=Math.floor(L.height*le),L.isDataArrayTexture?Et=ue.depth:L.isData3DTexture?Et=Math.floor(ue.depth*le):Et=1,Ot=0,kt=0,$t=0}Q!==null?(Nt=Q.x,Jt=Q.y,Se=Q.z):(Nt=0,Jt=0,Se=0);let xe=gt.convert(X.format),Xe=gt.convert(X.type),Ut;X.isData3DTexture?(zt.setTexture3D(X,0),Ut=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(zt.setTexture2DArray(X,0),Ut=Z.TEXTURE_2D_ARRAY):(zt.setTexture2D(X,0),Ut=Z.TEXTURE_2D),_t.activeTexture(Z.TEXTURE0),_t.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),_t.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_t.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);let Je=_t.getParameter(Z.UNPACK_ROW_LENGTH),he=_t.getParameter(Z.UNPACK_IMAGE_HEIGHT),Li=_t.getParameter(Z.UNPACK_SKIP_PIXELS),qe=_t.getParameter(Z.UNPACK_SKIP_ROWS),Ir=_t.getParameter(Z.UNPACK_SKIP_IMAGES);_t.pixelStorei(Z.UNPACK_ROW_LENGTH,ue.width),_t.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ue.height),_t.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ot),_t.pixelStorei(Z.UNPACK_SKIP_ROWS,kt),_t.pixelStorei(Z.UNPACK_SKIP_IMAGES,$t);let ci=L.isDataArrayTexture||L.isData3DTexture,Di=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let le=Bt.get(L),Ge=Bt.get(X),Mn=Bt.get(le.__renderTarget),ve=Bt.get(Ge.__renderTarget);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,Mn.__webglFramebuffer),_t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<Et;Fe++)ci&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,et,$t+Fe),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Bt.get(X).__webglTexture,St,Se+Fe)),Z.blitFramebuffer(Ot,kt,Ot+Lt,kt+bt,Nt,Jt,Nt+Lt,Jt+bt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(et!==0||L.isRenderTargetTexture||Bt.has(L)){let le=Bt.get(L),Ge=Bt.get(X);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,D),_t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,O);for(let Mn=0;Mn<Et;Mn++)ci?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,le.__webglTexture,et,$t+Mn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,le.__webglTexture,et),Di?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ge.__webglTexture,St,Se+Mn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ge.__webglTexture,St),et!==0?Z.blitFramebuffer(Ot,kt,Ot+Lt,kt+bt,Nt,Jt,Nt+Lt,Jt+bt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Di?Z.copyTexSubImage3D(Ut,St,Nt,Jt,Se+Mn,Ot,kt,Lt,bt):Z.copyTexSubImage2D(Ut,St,Nt,Jt,Ot,kt,Lt,bt);_t.bindFramebuffer(Z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Di?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(Ut,St,Nt,Jt,Se,Lt,bt,Et,xe,Xe,ue.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ut,St,Nt,Jt,Se,ue.width,ue.height,Et,xe,ue.data):Z.texSubImage3D(Ut,St,Nt,Jt,Se,Lt,bt,Et,xe,Xe,ue):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,St,Nt,Jt,Lt,bt,xe,Xe,ue.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,St,Nt,Jt,ue.width,ue.height,xe,ue.data):Z.texSubImage2D(Z.TEXTURE_2D,St,Nt,Jt,Lt,bt,xe,Xe,ue);_t.pixelStorei(Z.UNPACK_ROW_LENGTH,Je),_t.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,he),_t.pixelStorei(Z.UNPACK_SKIP_PIXELS,Li),_t.pixelStorei(Z.UNPACK_SKIP_ROWS,qe),_t.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ir),St===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ut),_t.unbindTexture()},this.initRenderTarget=function(L){Bt.get(L).__webglFramebuffer===void 0&&zt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?zt.setTextureCube(L,0):L.isData3DTexture?zt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?zt.setTexture2DArray(L,0):zt.setTexture2D(L,0),_t.unbindTexture()},this.resetState=function(){V=0,F=0,H=null,_t.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Go={uT:{value:0},uRes:{value:new ee(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new Qt},uTop:{value:new Qt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02}},Pn=Go,Es=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},sd="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",kx=.3,rd=()=>new Be({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Go),side:ze,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${sd}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=uPx*iG.y*clamp(9./z,.62,1.7);vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),Vx=()=>new Be({uniforms:Object.assign({uSway:{value:0}},Go),side:ze,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,extensions:{derivatives:!0},vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway;varying vec3 vP,vF;varying float vZ;${sd}void main(){vF=fc;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;vec4 v=viewMatrix*p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`#define FACE ${kx}
uniform vec3 uBg,uTop;uniform float uFog,uDay;varying vec3 vP,vF;varying float vZ;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));vec3 b=vF.x<0.?uBg:mix(uBg,vF,FACE);vec3 c=uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l);gl_FragColor=vec4(mix(uBg,c,exp(-uFog*vZ*.8)),1.);}`}),yn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,r||this.w),this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let a=s??this.grp;return this.pg.push(a,a,a),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(o,l,h)=>[t+o*r+h*a,e+l,n-o*a+h*r]}box(t,e,n,s,r,a,o,l,h){h=h||{};let d=this.put(t,e,n,o),m=s/2,c=a/2,f=h.slope||0,p=this.fc,v=[d(-m,0,-c),d(m,0,-c),d(m,0,c),d(-m,0,c),d(-m,r,-c),d(m,r,-c),d(m,r+f,c),d(-m,r+f,c)];l&&(this.fc=l);for(let g of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...g.map(y=>v[y]),h.g);if(this.fc=p,l)for(let[g,y]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!h.flat||g>3||y>3)&&this.line(v[g],v[y],l,h.g,h.w);return d}tube(t,e,n,s,r,a,o,l,h){h=h||{};let d=this.fc;l&&(this.fc=l);let m=(c,f,p)=>{let v=(p/o+(h.turn||0))*Math.PI*2;return[t+Math.sin(v)*c,e+f,n+Math.cos(v)*c]};for(let c=0;c<o;c++){let f=m(s,0,c),p=m(s,0,c+1),v=m(r,a,c+1),g=m(r,a,c);h.open||this.quad(f,p,v,g,h.g),l&&(s&&this.line(f,p,l,h.g,h.w),r&&this.line(g,v,l,h.g,h.w),h.skip&&c%h.skip||this.line(f,g,l,h.g,h.w))}return this.fc=d,this}ring(t,e,n,s,r,a){let o=Array.from({length:n},(l,h)=>{let d=h/n*Math.PI*2;return t(Math.cos(d)*e,Math.sin(d)*e)});return this.poly(o,s,!0,r,a)}land(t,e,n,s){let r=(o,l)=>[t.x0+o*t.step,t.h[l*t.nx+o],t.z0+l*t.step],a=this.fc;for(let o=0;o<t.nz-1;o++)for(let l=0;l<t.nx-1;l++)this.fc=n(t.x0+(l+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+l])||a,this.tri(r(l,o),r(l,o+1),r(l+1,o),s).tri(r(l+1,o),r(l,o+1),r(l+1,o+1),s);this.fc=a;for(let o=0;o<t.nz;o++)for(let l=0;l<t.nx;l++){if(l<t.nx-1&&o%e===0){let h=n(t.x0+(l+.5)*t.step,t.z0+o*t.step,t.h[o*t.nx+l]);h&&this.line(r(l,o),r(l+1,o),h,s)}if(o<t.nz-1&&l%e===0){let h=n(t.x0+l*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+l]);h&&this.line(r(l,o),r(l,o+1),h,s)}}return this}mesh(t){t=t||{};let e=new He;if(this.p.length){let r=new We;r.setAttribute("position",new be(this.p,3)),r.setAttribute("fc",new be(this.pc,3)),r.setAttribute("g",new be(this.pg,1));let a=new Ie(r,Vx());a.material.uniforms.uSway.value=t.sway||0,a.frustumCulled=!!t.cull,a.matrixAutoUpdate=!t.still,e.add(a)}let n=new ys;n.setAttribute("position",new be([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("iA",new Qn(new Float32Array(this.a),3)),n.setAttribute("iB",new Qn(new Float32Array(this.b),3)),n.setAttribute("iC",new Qn(new Float32Array(this.c),3)),n.setAttribute("iG",new Qn(new Float32Array(this.g),2)),n.instanceCount=this.a.length/3;let s=new Ie(n,rd());return s.material.uniforms.uSway.value=t.sway||0,s.frustumCulled=!1,s.renderOrder=1,e.add(s),e.lines=s,e.count=n.instanceCount,e}},Vo=class{constructor(t){this.max=t;let e=this.geo=new ys;e.setAttribute("position",new be([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Qn(new Float32Array(t*s),s);r.setUsage(hc),e.setAttribute(n,r)}this.mesh=new Ie(e,rd()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function ad(){let i=new Ie(new sr(1,24,16),new Be({uniforms:Go,side:Le,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var Rs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Cs=Math.PI*2,Ho=(i,t,e)=>i+(t-i)*e,Wn=(i,t,e)=>i.map((n,s)=>Ho(n,t[s],e)),Gx=[1,1,1];function od(i){let t=new Bo({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Zs,n=new Qe(55,1,.08,900),s=new Vo(6e3),r=ad(),a=new fe;t.autoClear=!0,e.matrixWorldAutoUpdate=!0;let o=null,l=null,h=1.5,d=new Map,m=(_,u)=>{let x=new yn,M=_.col||u.lamp;if(_.r){for(let A of[(R,P)=>[R,P,0],(R,P)=>[0,R,P],(R,P)=>[R,0,P]])x.ring(A,_.r,14,M,0,1.1);x.fc=M,x.tube(0,-_.r*.7,0,_.r*.66,_.r*.93,_.r*.7,8).tube(0,0,0,_.r*.93,_.r*.66,_.r*.7,8)}else if(_.cone)x.tube(0,-_.hy,0,_.hx,.03,_.hy*2,8,M,{w:1.1}).tube(0,-_.hy*.1,0,_.hx*.56,_.hx*.42,.1,8,M);else{let A=_.hx,R=_.hy,P=_.hz;x.box(0,-R,0,A*2,R*2,P*2,0,M,{w:1.1}),x.line([-A,-R,P],[A,R,P],M).line([-A,-R,-P],[A,R,-P],M)}let b=x.mesh();return b.matrixAutoUpdate=!1,b};function c(_){if(o){e.remove(o.root);for(let D of[...o.mills,...o.props])D.traverse(O=>{O.geometry&&(O.geometry.dispose(),O.material.dispose())})}let u=_.w,x=u.pal,M=new He,A=d.get(_.k);A||(A=new He,A.add(u.frame.mesh({still:!0})),u.weed&&A.add(u.weed.mesh({sway:u.weedBase||0})),d.set(_.k,A)),M.add(A);let R=(u.mills||[]).map(D=>{let O=D.frame.mesh();return O.position.set(D.x,D.y,D.z),O.rotation.y=D.yaw||0,O.rotation.order="YXZ",M.add(O),O}),P=u.props.map(D=>{let O=m(D,x);return M.add(O),O});Pn.uBg.value.setRGB(...x.bg),Pn.uTop.value.setRGB(...x.top),Pn.uFog.value=x.fog,Pn.uDay.value=x.day,Pn.uLit.value=[1,0,0,0,0,1,1,1],l&&f(x),e.add(M),o={G:_,root:M,mills:R,props:P}}let f=_=>{l.look.uInk.value.setRGB(..._.hero),l.look.uBg.value.setRGB(..._.bg),l.look.uFace?l.look.uFace.value=.32:l.look.uTint.value=_.day?.25:1,l.bikeMat.color.setRGB(..._.lamp,je)};function p(_){l&&e.remove(l.root),l=_,e.add(_.root),o&&f(o.G.w.pal)}let v=(_,u,x,M,b,A,R,P,D,O)=>{let V=[],F=Math.cos(M),H=Math.sin(M);for(let W=0;W<A;W++){let I=W/A*Cs+(O||0),q=Math.cos(I)*b,k=Math.sin(I)*b;V.push(D?[_+q,u,x+k]:[_+q*F,u+k,x-q*H])}return s.poly(V,R,!0,P),V};function g(_,u,x,M,b){let A=_.col||b.lamp,R=_.y+(_.float?0:1.25)+Math.sin(M*1.8+_.x)*.08,P=u?.46:.34,D=[];for(let H=0;H<6;H++){let W=H/6*Cs+M*.9;D.push([_.x+Math.cos(W)*P,R,_.z+Math.sin(W)*P])}let O=[_.x,R+P*1.6,_.z],V=[_.x,R-P*1.6,_.z],F=u?b.lamp:A;s.poly(D,F,!0,1.4);for(let H of D)s.line(H,O,F,1.4),s.line(H,V,F,1.4);if(u)for(let H=0;H<3;H++){let W=.9+H*.7+(1-x)*3;v(_.x,R-.9+H*.08,_.z,0,W,26,Wn(b.lamp,b.bg,H*.28),1.2,!0,M*(.2+H*.1))}else{let H=_.float?14:34;for(let W=0;W<4;W++){let I=W/4*Cs+.4;s.line([_.x+Math.cos(I)*.14,R+1,_.z+Math.sin(I)*.14],[_.x+Math.cos(I)*.14,R+H,_.z+Math.sin(I)*.14],Wn(A,b.bg,.35),1)}}}function y(_,u,x,M){let b=Wn(M.ink,M.lamp,u),A=_.y+(_.up?0:_.r*.86);for(let R=0;R<2+Math.round(u*2);R++){let P=v(_.x,A,_.z,_.yaw||0,_.r-R*.3,32,R?Wn(b,M.bg,R*.2):b,R?1:2,_.up,x*(R%2?-.5:.35)*u);if(R===1)for(let D=0;D<32;D+=4){let O=P[D];s.line(O,[Ho(O[0],_.x,.12),Ho(O[1],A,.12),Ho(O[2],_.z,.12)],b,1)}}if(u>.05)for(let R=0;R<6;R++){let P=R/6*Cs;s.line([_.x+Math.cos(P)*.2,A+_.r+1,_.z+Math.sin(P)*.2],[_.x+Math.cos(P)*.2,A+_.r+1+30*u,_.z+Math.sin(P)*.2],Wn(M.lamp,M.bg,.3),1)}}function w(_,u,x){for(let M of _.fish||[]){let b=M.a+u*M.v;for(let A=0;A<M.n;A++){let R=b-A*.055+Math.sin(A*5.3)*.05,P=M.r+Math.sin(A*2.7)*1.8,D=Math.cos(R)*P,O=Math.sin(R)*P,V=M.y+Math.sin(A*1.9+u*.6)*1.1,F=Math.sign(M.v),H=-Math.sin(R)*F,W=Math.cos(R)*F,I=Math.sin(u*7+A)*.07,q=[D+H*.24,V,O+W*.24],k=[D-H*.2,V,O-W*.2],N=x.fish;s.line(q,[D,V+.1,O],N,1),s.line([D,V+.1,O],k,N,1),s.line(k,[D,V-.1,O],N,1),s.line([D,V-.1,O],q,N,1);let z=[D-H*.38-W*I,V,O-W*.38+H*I];s.line(k,[z[0],V+.12,z[2]],N,1),s.line(k,[z[0],V-.12,z[2]],N,1)}}for(let M of _.jelly||[]){let b=1+.16*Math.sin(u*1.6+M.p),A=M.y+Math.sin(u*.5+M.p)*.9,R=M.r*b,P=M.r*.8/b,D=x.jelly;v(M.x,A,M.z,0,R,12,D,1.2,!0),v(M.x,A+P*.6,M.z,0,R*.78,12,Wn(D,x.bg,.3),1,!0);for(let O=0;O<6;O++){let V=O/6*Cs,F=Math.cos(V),H=Math.sin(V),W=[M.x+F*R,A,M.z+H*R],I=[M.x+F*R*.78,A+P*.6,M.z+H*R*.78];s.line(W,I,D,1),s.line(I,[M.x,A+P,M.z],D,1);let q=[M.x+F*R*.7,A,M.z+H*R*.7];for(let k=1;k<5;k++){let N=[M.x+F*R*(.7-k*.07)+Math.sin(u*1.4+k+O)*.1*k,A-k*M.r*.55,M.z+H*R*(.7-k*.07)+Math.cos(u*1.2+k*.8+O)*.1*k];s.line(q,N,Wn(D,x.bg,k*.16),.8),q=N}}}if(_.whale){let M=_.whale,b=u*.035,A=[];for(let F=0;F<=12;F++){let H=F/12,W=b-H*.42,I=Math.sin(Math.min(1,H*1.25)*Math.PI)**.62*2.7+(H>.8?.28:.05),q=M.y+Math.sin(u*.7-H*2.6)*H*1.6+Math.sin(u*.11)*3,k=[Math.cos(W)*M.r,q,Math.sin(W)*M.r];A.push(Array.from({length:10},(N,z)=>{let B=z/10*Cs;return[k[0]+Math.cos(W)*Math.cos(B)*I,k[1]+Math.sin(B)*I*.86,k[2]+Math.sin(W)*Math.cos(B)*I]}))}let R=x.whale;A.forEach((F,H)=>{if(s.poly(F,Wn(R,x.bg,.25),!0,1),H)for(let W=0;W<10;W++)s.line(A[H-1][W],F[W],R,1.1)});let P=b-.42,D=M.y+Math.sin(u*.7-2.6)*1.6+Math.sin(u*.11)*3,O=(F,H,W)=>[Math.cos(P-F)*(M.r+H),D+W,Math.sin(P-F)*(M.r+H)],V=Math.sin(u*.7-3.2)*.9;for(let F of[1,-1])s.poly([O(0,0,0),O(.05,3.2*F,V),O(.09,3*F,V),O(.055,0,V*.6)],R,!1,1.3);for(let F of[1,-1]){let H=b-.13,W=(I,q,k)=>[Math.cos(H-I)*(M.r+q),M.y+Math.sin(u*.11)*3+k,Math.sin(H-I)*(M.r+q)];s.poly([W(0,2.3*F,-1),W(.06,5.6*F,-2.4+Math.sin(u*.7)*.8),W(.1,5*F,-2.4+Math.sin(u*.7)*.8),W(.05,2.3*F,-1.2)],R,!0,1.2)}}}let S=[0,0,0,0,0];function T(_,u,x,M){let b=_.w,A=b.pal,R=1-Math.exp(-M/.6);Pn.uT.value=x,b.lights.forEach((D,O)=>{S[O+1]+=((u.lit.includes(O)?1:0)-S[O+1])*R,Pn.uLit.value[O+1]=S[O+1]});let P=u.lit.length>=b.lights.length?1:0;S[4]+=(P-S[4])*R,Pn.uLit.value[4]=S[4],o.mills.forEach((D,O)=>{D.rotation.z=x*(.7+O*.09)}),o.props.forEach((D,O)=>{let V=b.props[O];if(D.visible=Math.abs(V.c[0]-n.position.x)+Math.abs(V.c[2]-n.position.z)<150,!!D.visible){if(V.r)D.matrix.compose(new K(...V.c),new nn(...V.rot),new K(1,1,1));else{let[F,H,W,I]=b.P.basis(V);D.matrix.set(F[0],H[0],W[0],I[0],F[1],H[1],W[1],I[1],F[2],H[2],W[2],I[2],0,0,0,1)}D.matrixWorldNeedsUpdate=!0}}),s.begin(),b.lights.forEach((D,O)=>g(D,u.lit.includes(O),S[O+1],x,A)),y(b.gate,S[4],x,A);for(let D of b.rings||[]){let O=D.hit!=null?Math.max(0,1-(_.t-D.hit)/.8):0;v(D.x,D.y,D.z,D.yaw,D.r+O*.7,28,Wn(A.lamp,A.day?A.ink:Gx,O),1.6+O*2),v(D.x,D.y,D.z,D.yaw,D.r*.86,28,Wn(A.lamp,A.bg,.45),1,!1,x)}w(b,x,A),s.end(),t.render(e,n)}let E=(_,u,x)=>{h=Math.min(x,window.devicePixelRatio||1),t.setPixelRatio(h),t.setSize(_,u,!1),n.aspect=_/u,Pn.uRes.value.set(_/2,u/2),Pn.uPx.value=.62};return e.add(r,s.mesh),{gl:t,cam:n,world:c,setHero:p,draw:T,size:E,reset:()=>S.fill(0)}}var Nc=(i,t,e)=>Math.max(t,Math.min(e,i)),Uc=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mr=(i,t)=>1-Math.exp(-i/t),Fc=(i,t,e)=>i+(t-i)*e,Hx={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Wo=.17;function ld(){let i={yaw:0,pitch:Wo,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=Wo,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Uc(i.yaw+t),i.pitch=Nc(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-Wo,a=Math.cos(r),o=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],l=Math.hypot(...o);return l>1&&(o=o.map(h=>h/l)),{x:o[0],y:o[1],z:o[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Uc(i.yaw+Nc(Uc(t.yaw-i.yaw),-1.4,1.4)*Mr(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(Wo-i.pitch)*Mr(n,1.6))),i.y=t.air||t.mode==="swim"?Fc(i.y,t.y,Mr(n,.08)):Fc(i.y,t.y,Mr(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,o=t.aspect<1,l=Hx[a.mode],h=Nc((a.v-6)/10,0,1),d=i.yaw,m=i.pitch,c=(o?l[1]:l[0])+h*1.2;s&&(d=a.yaw+2.5+Math.sin(r*.13)*.35,m=.06,c=o?5.6:5);let f=[a.x,i.y+l[2],a.z],p=Math.cos(m),v=[f[0]-Math.sin(d)*p*c,f[1]+.3+Math.sin(m)*c,f[2]-Math.cos(d)*p*c],g=Math.min(e.w.P.clear(f,v),e.space.sight(f,v));i.k=Math.min(g,i.k+(g-i.k)*Mr(n,.35));let y=f.map((S,T)=>Fc(S,v[T],i.k));y[1]=Math.max(y[1],e.w.P.at(y[0],y[2])+.3),e.w.water!=null&&(y[1]=Math.max(y[1],e.w.water+.35)),t.position.set(...y);let w=[f[0]+Math.sin(d)*1.6,f[1]+.1,f[2]+Math.cos(d)*1.6];s&&(w=o?[f[0],f[1]-1.35,f[2]]:[f[0]+Math.cos(d)*1.55,f[1]-.1,f[2]-Math.sin(d)*1.55]),t.lookAt(...w),t.fov=(o?62:52)+h*8,t.updateProjectionMatrix()},i}var cd={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function hd(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,a=d=>{n.delete(d.pointerId),s===d.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},o=i.canvas,l=i.stick.firstElementChild;o.addEventListener("pointerdown",d=>{if(i.on()){try{o.setPointerCapture(d.pointerId)}catch{}n.set(d.pointerId,[d.clientX,d.clientY]),d.pointerType!=="mouse"&&s===null&&d.clientX<innerWidth/2&&(s=d.pointerId,e.o=[d.clientX,d.clientY],i.stick.style.left=d.clientX+"px",i.stick.style.top=d.clientY+"px",l.style.transform="",i.stick.hidden=!1)}}),o.addEventListener("pointermove",d=>{let m=n.get(d.pointerId);if(m){if(d.pointerId===s){let c=(d.clientX-e.o[0])/52,f=(d.clientY-e.o[1])/52,p=Math.hypot(c,f);p>1&&(c/=p,f/=p),e.x=c,e.y=-f,l.style.transform=`translate(${c*40}px,${f*40}px)`}else{let c=3.4/Math.min(innerWidth,800);i.look(-(d.clientX-m[0])*c,(d.clientY-m[1])*c*.7)}n.set(d.pointerId,[d.clientX,d.clientY])}});for(let d of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(d,a);for(let[d,m]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(d,c=>{r=m,c.preventDefault()});i.button.addEventListener("contextmenu",d=>d.preventDefault()),addEventListener("keydown",d=>{if(!i.on()||d.ctrlKey||d.metaKey||d.altKey)return;let m=cd[d.code];!m||m==="act"&&d.target.closest&&d.target.closest("button")||(t[m]=1,d.preventDefault())}),addEventListener("keyup",d=>{let m=cd[d.code];m&&(t[m]=0)});let h=()=>{for(let d in t)t[d]=0;r=0;for(let d of[...n.keys()])a({pointerId:d})};return addEventListener("blur",h),document.addEventListener("visibilitychange",h),{calm:h,key:t,st:e,read(){let d=e.x+(t.d?1:0)-(t.a?1:0),m=e.y+(t.w?1:0)-(t.s?1:0),c=Math.hypot(d,m);c>1&&(d/=c,m/=c,c=1),c<.12&&(d=m=0);let f=t.slow?.3:1;return{x:d*f,y:m*f,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var N1=Lr(Oc()),U1=Lr(ud()),F1=Lr(dd()),O1=Lr(fd());var $o=i=>new K(i[0],i[1],i[2]),fn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),l=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new fe().makeBasis(o,l,new K().crossVectors(o,l))};return new nn().setFromRotationMatrix(s($o(e),$o(n)).multiply(s($o(i),$o(t)).transpose()))};function pd(i){let t=i.humanoid,e=w=>t.getNormalizedBoneNode(w),n=w=>t.getRawBoneNode(w),s=w=>w.getWorldPosition(new K);i.scene.updateMatrixWorld(!0);let r={};for(let w of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[w]=s(n(w));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),l={},h=(w,S,T)=>{l[w]=S;let E=e(w);E&&E.quaternion.copy(T?l[T].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],c=[0,0,1],f=w=>w.map(S=>-S),p=(w,S,T)=>w.map((E,_)=>E+(S[_]-E)*T),v=(w,S)=>w.map((T,E)=>T-S[E]),g=(w,S)=>[w[1]*S[2]-w[2]*S[1],w[2]*S[0]-w[0]*S[2],w[0]*S[1]-w[1]*S[0]];function y(w,S){h("hips",fn(m,d,w.up,w.left)),h("spine",fn(m,d,p(w.up,w.cu,.4),p(w.left,w.cl,.35)),"hips"),h("chest",fn(m,d,p(w.up,w.cu,.8),p(w.left,w.cl,.7)),"spine"),h("upperChest",fn(m,d,w.cu,w.cl),"chest");let T=g(w.hu,w.hf);h("neck",fn(m,d,p(w.cu,w.hu,.5),p(w.cl,T,.5)),"upperChest"),h("head",fn(m,d,w.hu,T),"neck");for(let[_,u,x]of[["left","L",1],["right","R",-1]]){let M=v(w["kn"+u],w["hi"+u]),b=v(w["an"+u],w["kn"+u]),A=w.left,R=f(m);h(_+"UpperLeg",fn(R,d,M,A),"hips"),h(_+"LowerLeg",fn(R,d,b,A),_+"UpperLeg"),h(_+"Foot",fn(c,m,w["fw"+u],f(w["so"+u])),_+"LowerLeg"),h(_+"Toes",fn(c,m,w["tw"+u],p(f(w["so"+u]),m,.2)),_+"Foot");let P=v(w["el"+u],w["sh"+u]),D=w["fd"+u],O=[x,0,0],V=[0,-x,0],F=g(P,D);Math.hypot(...F)<.04&&(F=g(P,w.cf));let H=Math.max(0,P[1]/.25+.2)*.45,W=v(w["sh"+u],w.che),I=W[0]*w.cf[0]+W[1]*w.cf[1]+W[2]*w.cf[2],q=p(p(w.cl.map($=>$*x),w.cu,H-.06+(S.br||0)*.1),w.cf,I*3.2);h(_+"Shoulder",fn(O,c,q,w.cf),"upperChest"),h(_+"UpperArm",fn(O,V,P,F),_+"Shoulder"),h(_+"LowerArm",fn(O,V,D,F),_+"UpperArm"),h(_+"Hand",l[_+"LowerArm"].clone(),_+"LowerArm");let k=S.open?.12:1;for(let $ of["Index","Middle","Ring","Little"])for(let[Y,J]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let tt=e(_+$+Y);tt&&tt.rotation.set(0,0,-x*J*k)}let N=e(_+"ThumbMetacarpal"),z=e(_+"ThumbProximal"),B=e(_+"ThumbDistal");N&&N.rotation.set(0,x*.35*k,-x*.25*k),z&&z.rotation.set(0,x*.55*k,0),B&&B.rotation.set(0,x*.6*k,0)}let E=((w.hiL[1]+w.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+w.pel[0]*a,o.y+E-r.leftUpperLeg.y,o.z+w.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:y}}var md=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var Wx=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Xx=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,qx=(i,t)=>{let e=0;for(let[n,s,r,a,o,l]of Wx){let h=Math.abs(t-n);h>180&&(h=360-h),e+=l*Math.exp(-Math.pow(h/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var gd=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=qx(t,Math.atan2(Math.abs(i)-.077,e-Xx(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*md(.16,.26,t)*(1-md(.56,.63,t))};var Bc=Math.PI/2,Ln=(i,t,e)=>Math.max(t,Math.min(e,i)),Xi=(i,t,e)=>(e=Ln((e-i)/(t-i),0,1),e*e*(3-2*e)),Jo=(i,t)=>Math.exp(-i*i/(2*t*t)),ii=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let l=a-i[0],h=o-i[1],d=Math.hypot(l,h)||1e-9,m=t[0]-i[0],c=t[1]-i[1],f=Math.hypot(m,c),p=Math.acos(Ln((l*m+h*c)/(d*f),-1,1))*57.3;if(p>=n||d>=f*s)return[0,0,0];let v=Math.cos(p/n*Bc)**2,g=v*(d<f?Math.sin(d/f*Bc)**1.5:Math.cos((d-f)/(f*(s-1))*Bc)**1.2)*e*.001;return[-l/d*g,-h/d*g,d<f?r*.001*v*Math.sin(d/f*Math.PI):0]},rn=(i,t,e,n)=>(s,r)=>{let a=Jo(s-i[0],t)*Jo(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},bi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Yx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},ri=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ko=ri.length,si=Object.fromEntries(ri.map((i,t)=>[i,t])),zc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Zx=([i,t,e,n,s,r,a,o,l,h])=>{let d=Math.min(12.5,s*1e3),m=p=>1+s*1.6/Math.hypot(s-p[0],r-p[1]),c=[.06,t-.016],f=[.058,r+.002];return{frontM:ii([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ii([l-.004,h+.06],[l-.012,h+.002],5,34,1.35),corr:bi(ii([.002,o-.02],[a+.01,o],5.2,42,1.55),rn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:bi(ii([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),rn([.004,t+.006],.006,.006,[0,0,.8])),palp:bi(rn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),rn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:bi(rn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),rn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),rn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),rn([l,h],.014,.008,[-.4,-1,0])),lev:rn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:bi(ii(c,[s,r],d*.62,40,m(c),1.2),rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:bi(ii([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:ii(f,[s,r],d*.42,30,m([.058,r])),dep:ii([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:ii([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:bi(rn([0,r-.02],.012,.008,[0,3.4,1]),rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(p,v)=>{let g=1-Xi(.012,.03,Math.hypot(p,(v-r)*1.6));return[-p*.3*g,-(v-r)*.18*g,1.6*.001*g*Jo(p,.012)]},mass:bi(rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(p,v)=>{let g=(1-Xi(.01,.022,Math.abs(p)))*Jo(v-r,.007);return[0,-(v-r)*.38*g,-.4*.001*g]}),jaw:(p,v)=>{let g=Xi(r-.002,r-.03,v)*(1-Xi(.045,.07,Math.abs(p)));return[0,-6*.001*g,-1.2*.001*g]}}},$x={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Kx(i,t){let e=1-Ln(i.mouth*1.6,0,1),n=Math.max(Xi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[si[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Ln(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Sr=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function xd(i,t,e){let n=Yx[i.id],s=$x[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,l=t.attributes.shade.array,h=t.attributes.si.array,d=t.attributes.mb.array,m=t.attributes.ma.array,c=t.attributes.sway.array,f=[],p=[];for(let Y=0;Y<r;Y++){if(h[Y*4]!==5||c[Y])continue;let J=Sr(l,Y,255,210,200)?0:Sr(l,Y,220,211,220)?1:Sr(l,Y,255,255,255)?2:Sr(l,Y,200,154,154)?3:Sr(l,Y,240,232,232)?4:-1;J>=0&&(f.push(Y),p.push(J))}let v=f.length;if(!v)return null;let g=(Y,J)=>i.lo[J]+a[Y*3+J]/65535*(i.hi[J]-i.lo[J]),y=f.map(Y=>g(Y,0)),w=f.map(Y=>g(Y,1)),S=f.map(Y=>g(Y,2)),T=[];for(let Y=0;Y<v;Y++)!p[Y]&&S[Y]>-.02&&o[f[Y]*3+2]>20&&T.push(Y);let E=(Y,J)=>{let tt=0,ht=0;for(let lt of T){let pt=(y[lt]-Y)**2+(w[lt]-J)**2+4e-6,mt=1/(pt*pt);tt+=mt*S[lt],ht+=mt}return tt/ht},_=.004,u=Zx(n),x=ri.map(()=>[]);for(let Y=0;Y<v;Y++){let J=y[Y],tt=w[Y],ht=S[Y];if(ht<-.045||p[Y]===4)continue;let lt=Xi(-.045,-.01,ht),pt=null,mt=0;ri.forEach((ft,it)=>{if(!(p[Y]===1&&ft!=="palp"&&ft!=="orb"&&ft!=="lev"))for(let Mt of[1,-1]){let It=Xi(-.004,.004,Mt*J)*lt;if(!It)continue;let Ct=u[ft](Mt*J,tt),jt=Ct[0]*Mt*It*zc[it],Ht=Ct[1]*It*zc[it];Math.abs(jt)+Math.abs(Ht)+Math.abs(Ct[2])<2e-5||(pt===null&&(pt=ht>0?(E(J+_,tt)-E(J-_,tt))/(2*_):0,mt=ht>0?(E(J,tt+_)-E(J,tt-_))/(2*_):0),x[it].push(Y,Mt>0?0:1,jt,Ht,Ct[2]*It*zc[it]+Ln(pt,-1.5,1.5)*jt+Ln(mt,-1.5,1.5)*Ht))}})}let M=x.map(Y=>Float32Array.from(Y)),b=new Float32Array(v*3),A=new Float32Array(v*3);f.forEach((Y,J)=>{for(let tt=0;tt<3;tt++)b[J*3+tt]=d[Y*3+tt]/127*i.mo,A[J*3+tt]=m[Y*3+tt]/127*i.mo});let R=new e(new Float32Array(r*3),3);R.setUsage(35048),t.setAttribute("mb",R);let P=[];{let Y=f[0],J=Y;for(let tt of f)tt>J+40&&(P.push([Y*3,(J-Y+1)*3]),Y=tt),J=tt;P.push([Y*3,(J-Y+1)*3])}let D=new Float32Array(Ko),O=new Float32Array(Ko),V=new Float32Array(v*3),F={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},H=Math.min(1,(n[3]/.014)**1.5),W=ri.map(Y=>(s.g[Y]||1)*(Y==="palp"?H:1)),I=ri.map(Y=>s.r[Y]||0),q=ri.map(Y=>s.lr&&s.lr[Y]||[1,1]),k=s.r.close||0,N=ri.map(Y=>s.e&&s.e[Y]||0),z=r*7%10,B=0,$=(Y,J)=>{V.fill(0);let tt=[0,0],ht=1-B;for(let mt=0;mt<2;mt++)tt[mt]=Ln(k*ht+Y[si.orb]*.42+Y[si.palp]*.22-Y[si.lev]*.15,-.12,1)*(1-J)+J;let lt=Y[si.jaw]*.84;for(let mt=0;mt<v;mt++){let ft=y[mt]>0?tt[0]:tt[1];for(let it=0;it<3;it++)V[mt*3+it]=b[mt*3+it]*ft+A[mt*3+it]*lt;p[mt]===4&&(V[mt*3+2]=-.0024-.0016*Math.max(0,ft))}for(let mt=0;mt<Ko;mt++){let ft=Y[mt];if(ft<.004)continue;let it=M[mt],Mt=Math.min(1.5,ft*q[mt][0]),It=Math.min(1.5,ft*q[mt][1]);for(let Ct=0;Ct<it.length;Ct+=5){let jt=it[Ct]*3,Ht=it[Ct+1]?It:Mt;V[jt]+=it[Ct+2]*Ht,V[jt+1]+=it[Ct+3]*Ht,V[jt+2]+=it[Ct+4]*Ht}}let pt=R.array;for(let mt=0;mt<v;mt++){let ft=f[mt]*3;pt[ft]=V[mt*3],pt[ft+1]=V[mt*3+1],pt[ft+2]=V[mt*3+2]}R.clearUpdateRanges();for(let[mt,ft]of P)R.addUpdateRange(mt,ft);R.needsUpdate=!0};return{now:O,count:v,names:ri,write:$,drive(Y,J){for(let ht in F)F[ht]=Ln(Y[ht]||0,0,1);Kx(F,D),z+=J,B+=(Ln(F.ef*1.3+F.joy+F.grit+F.wow,0,1)-B)*(J>0?Math.min(1,J*4):1);let tt=1+.07*Math.sin(z*31)*F.ef;for(let ht=0;ht<Ko;ht++){let lt=Ln((D[ht]*W[ht]+N[ht]*F.ef)*1.2*(ht===si.mass||ht===si.palp?tt:1)+I[ht]*(1-.6*B)*(ht===si.zyg?1-F.ef:1),0,1.4),pt=lt>O[ht];O[ht]+=(lt-O[ht])*(J>0?Math.min(1,J*(ht===si.jaw?22:pt?12:4)):1)}$(O,Ln(Y.blink||0,0,1))}}}var Ti=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Ti.push(i+t);var jo=Ti.length,wi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){wi[i+"Shoulder"]="upperChest",wi[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])wi[i+t]=i+e}function Jx(i){let t={},e=new sn;for(let s of Ti){let r=t[s]=new sn,a=i[s],o=wi[s]?i[wi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(wi[s]?t[wi[s]]:e).add(r)}let n=pd({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),Ti.forEach((o,l)=>{let h=t[o].matrixWorld.elements,d=i[o],m=l*12;for(let c=0;c<3;c++){let f=h[c],p=h[4+c],v=h[8+c];a[m+c*4]=f,a[m+c*4+1]=p,a[m+c*4+2]=v,a[m+c*4+3]=h[12+c]-(f*d[0]+p*d[1]+v*d[2])}})}}var Vc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${jo*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,_d=Vc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,jx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,yd=jx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Qx=Vc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",t_="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",e_={uKey:{value:new K(-.38,.66,.65)},uKeyC:{value:new K(.86,.8,.8)},uAmb:{value:new K(.2,.2,.27)},uRim:{value:new K(.1,.12,.3)},uFog:{value:0},uFogC:{value:new K},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new fe},uSd:{value:null},uSdM:{value:new fe}},n_=["haru","mio","tou"];function i_(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,l=i.attributes.sway.array,h=i.attributes.glow.array,d=f=>(f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)),m=(f,p,v,g)=>d(1-Math.abs(f-p)/(f<p?v:g)),c=t.joints;for(let f=0;f<e;f++){if(l[f]||h[f]>50)continue;let p=t.lo[1]+s[f*3+1]/65535*(t.hi[1]-t.lo[1]),v=r[f*3+2]/127;["left","right"].forEach((g,y)=>{let w=Ti.indexOf(g+"UpperLeg"),S=w+1,T=0;for(let A=0;A<4;A++)(a[f*4+A]===w||a[f*4+A]===S)&&(T+=o[f*4+A]/255);if(T<.3)return;let E=t.lo[0]+s[f*3]/65535*(t.hi[0]-t.lo[0]),_=t.lo[2]+s[f*3+2]/65535*(t.hi[2]-t.lo[2]);n[f*4+3]=Math.round(n_.includes(t.id)?0:gd(E,p,_)*127);let u=c[g+"UpperLeg"][1],x=c[g+"LowerLeg"][1],M=c[g+"Foot"][1];[A=>m((u-A)/(u-x),.52,.42,.4)*d(v*.9+.45),A=>m((u-A)/(u-x),.6,.28,.34)*d(-v*.9+.35),A=>m((x-A)/(x-M),.27,.22,.42)*d(-v*.8+.5)].forEach((A,R)=>{let P=A(p)*T;P>n[f*4+1]/127&&(n[f*4]=y*4+R,n[f*4+1]=Math.round(Math.min(1,P)*127),n[f*4+2]=Math.round(Math.max(-1,Math.min(1,(A(p+.01)-A(p-.01))/.02*T/20))*127))})})}return n}function s_(i,t){let e=t.n,n=new Int8Array(e*2),s=_=>i.attributes[_].array,r=s("position"),a=s("normal"),o=s("si"),l=s("sw"),h=s("shade"),d=s("sway"),m=s("glow"),c=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),f=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!f)return n;let p=(_,u)=>t.lo[u]+r[_*3+u]/65535*(t.hi[u]-t.lo[u]),v=_=>h[_*3]<<16|h[_*3+1]<<8|h[_*3+2],g=new Uint8Array(e),y=new Map;for(let _=0;_<e;_++){let u=0;for(let R=1;R<4;R++)l[_*4+R]>l[_*4+u]&&(u=R);let x=g[_]=o[_*4+u],M=p(_,1);if(d[_]||m[_]||h[_*3]>250&&h[_*3+1]<216)continue;let b=v(_),A=y.get(b)||{chest:0,y1:0,y0:9,shin:0,x1:0};y.set(b,A),x===3&&A.chest++,A.y1=Math.max(A.y1,M),M>.3&&M<.5&&A.shin++,M>.3&&(A.y0=Math.min(A.y0,M)),x>5&&x<9&&(A.x1=Math.max(A.x1,Math.abs(p(_,0))))}let w=[...y.entries()].sort((_,u)=>u[1].chest-_[1].chest)[0];if(!w)return n;let S=w[1],T=_=>_>5&&_<9||_>13&&_<17,E=_=>_===10||_===11||_===18||_===19;for(let _=0;_<e;_++){let u=y.get(v(_)),x=g[_];if(!u||d[_]||m[_])continue;let M=p(_,0),b=p(_,1),A=a[_*3+2]/127,R=v(_)===w[0],P=0,D=0;if(T(x)){let O=Math.max(0,Math.min(1,(Math.abs(M)-.17)/(S.x1-.17)));P=(S.x1>.42?Math.sin(Math.PI*O):O)*f.top,D=M>0?1:-1}else if(R&&x<4)P=(.3+.7*c((1.15-b)/.32))*c((1.34-b)/.1)*(1-c(A*2)*c((b-.95)/.08))*f.top;else if(u.y1>.8&&(!R||S.shin>9)&&(E(x)||x===0)&&b>.03){let O=u.shin>9?.1:u.y0;P=(u.shin>9?.55:.25+.75*c((.8-b)/Math.max(.05,.8-O)))*c((.74-b)/.14)*c((b-.08)/.1)*f.leg,D=.5}n[_*2]=Math.round(Math.min(1,P)*127),n[_*2+1]=Math.round(D*127)}return n}var kc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function vd(i,t){let e={},n=null;async function s(l,h,d){let m=await fetch(l);if(!m.ok)throw new Error("lite.bin "+m.status);let c=new Uint8Array(await m.arrayBuffer());c[0]===31&&c[1]===139&&(c=new Uint8Array(await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let f=new DataView(c.buffer),p=f.getUint32(0,!0),v=JSON.parse(new TextDecoder().decode(c.subarray(4,4+p))),g=4+p;for(let y of v){let w=c.slice(g+y.at,g+y.at+y.bin).buffer,S=0,T=(P,D)=>{let O=new P(w,S,D);return S+=O.byteLength,O},E=new We,_=y.n,u=(P,D,O,V)=>E.setAttribute(P,new Oe(D,O,V)),x=T(Uint16Array,y.ni);E.setIndex(new Oe(x,1)),u("position",T(Uint16Array,_*3),3,!0),u("uv",T(Uint16Array,_*2),2,!0),u("normal",T(Int8Array,_*3),3,!0);let M=T(Int8Array,_*12);["mb","ma","mh","ms"].forEach((P,D)=>{let O=new Int8Array(_*3);for(let V=0;V<_;V++)for(let F=0;F<3;F++)O[V*3+F]=M[V*12+D*3+F];u(P,O,3,!0)}),u("sway",T(Uint8Array,_),1,!0),u("shade",T(Uint8Array,_*3),3,!0),u("line",T(Uint8Array,_*3),3,!0),u("glow",T(Uint8Array,_),1,!0),u("si",T(Uint8Array,_*4),4,!1),u("sw",T(Uint8Array,_*4),4,!0),E.setAttribute("mu",new Oe(i_(E,y),4,!0)),E.setAttribute("fl",new Oe(s_(E,y),2,!0));let b=xd(y,E,Oe),A=await createImageBitmap(new Blob([c.slice(g+y.at+y.bin,g+y.at+y.bin+y.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),R=new $e(A);R.flipY=!1,R.colorSpace=In,R.anisotropy=4,R.generateMipmaps=!0,R.minFilter=ni,R.needsUpdate=!0,e[h||y.id]={h:y,g:E,t:R,face:b},n=n||Jx(y.joints),d&&d(Object.keys(e).length/v.length)}return v}let r=await s(i,"",t),a=Vc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,h,d){let m=Object.assign({},l.U,{uK:{value:h},uLn:{value:d}});return new Be({uniforms:m,vertexShader:a,fragmentShader:o,side:d?Le:ze})},has:l=>!!e[l],add:(l,h)=>s(l,h),drop(l){let h=e[l];h&&(h.g.dispose(),h.t.dispose(),delete e[l])},make(l){let{h,g:d,t:m,face:c}=e[l],f=h.id,p=globalThis.LightPeople?globalThis.LightPeople.shaper(f,Ti,wi,h.joints,h.h):null,v=Array.from({length:jo*3},()=>new re),g=new Float32Array(jo*12),y=Array.from({length:4},()=>new re(0,0,0,.112)),w=[new re,new re],S=(V,F)=>{let H=Ti.indexOf(V)*12,W=h.joints[V],I=g,q=k=>I[H+k*4]*W[0]+I[H+k*4+1]*W[1]+I[H+k*4+2]*W[2]+I[H+k*4+3];F.x=q(0),F.y=q(1),F.z=q(2)},T=Object.assign({map:{value:m},uB:{value:v},uLo:{value:new K(...h.lo)},uSz:{value:new K(...h.hi.map((V,F)=>V-h.lo[F]))},uSw:{value:new K},uAt:{value:new K},uGr:{value:0},uWf:{value:0},uLm:{value:new K},uMo:{value:new re},uSm:{value:new K},uCm:{value:new K},uCt:{value:new K},uMu:{value:Array.from({length:8},()=>new re(0,0,0,0))},uTeam:{value:new K(1,1,1)},uFlu:{value:new re(...kc[f]||kc.rina)},uFlk:{value:0},uH:{value:h.h},uBr:{value:new re},uSoft:{value:h.soft||0},uMir:{value:new K},uLg:{value:y},uFw:{value:new re(0,1,0,0)},uFa:{value:new K},uTo:{value:w}},e_),E=V=>new Be(Object.assign({uniforms:T},V)),_=new He,u=new We;for(let V in d.attributes)u.setAttribute(V,d.attributes[V]);u.setIndex(d.index),u.setDrawRange(0,h.nl);let x=new Ie(d,E({vertexShader:_d,fragmentShader:yd,side:ze})),M=new Ie(u,E({vertexShader:Qx,fragmentShader:t_,side:Le}));for(let V of[x,M])V.frustumCulled=!1,_.add(V);x.renderOrder=1,M.renderOrder=2;let b=new Ie(d,E({vertexShader:_d,fragmentShader:yd,side:ze,defines:{MIR:1},depthWrite:!1,depthFunc:fs,blending:Ha,blendSrc:Ya,blendDst:qa,blendSrcAlpha:Wa,blendDstAlpha:Xa}));b.frustumCulled=!1,b.renderOrder=.5,b.visible=!1,_.add(b);let A=new K,R=new K,P=new K,D=null,O=0;return{id:f,G:_,body:x,mir:b,face:c,h:h.h*(p?globalThis.LightPeople.legs(f,h.joints,h.h):1),bare:h.bare||0,tris:(h.ni+h.nl)/3,line:M,U:T,bone:(V,F)=>{let H=Ti.indexOf(V)*12,W=h.joints[V],I=g,q=k=>(I[H+k*4]*W[0]+I[H+k*4+1]*W[1]+I[H+k*4+2]*W[2]+I[H+k*4+3])*h.h;return(F||new K).set(q(0),q(1),q(2)).add(T.uAt.value)},set(V,F,H){let W=H.weight;{let B=kc[f];if(B){let $=Math.min(1,.45*(H.ef||0)+.7*(H.tire||0))*B[4];T.uFlk.value+=($-T.uFlk.value)*Math.min(1,(H.dt||0)/B[5])}}n(V,{open:!1,br:(H.br||0)-.3+(W&&W.br||0)},g),p&&p(g);for(let B=0;B<jo*3;B++)v[B].fromArray(g,B*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((B,$)=>S(B,y[$])),S("spine",w[0]),S("upperChest",w[1]),T.uAt.value.set(F[0],F[1],F[2]);{let B=H.bb||0,$=H.ex||0;T.uBr.value.set(.009*B,.02*B,.0042*B-.003*$,.0035*B)}if(c?(T.uMo.value.set(1,0,0,0),H.near===!1?c.skip=1:(c.drive({ef:H.ef||0,tire:H.tire||0,mouth:H.mouth,joy:H.smile,grit:H.grit||0,wow:H.wow||0,blink:H.lid===void 0?H.blink:H.lid},c.skip?0:Math.min(.05,H.dt||0)),c.skip=0)):T.uMo.value.set((H.blink||0)*h.mo,(H.mouth||0)*h.mo,(H.smile||0)*h.mo,(H.fight||0)*h.mo),W){T.uSm.value.fromArray(W.hair.out[0]),T.uSw.value.fromArray(W.hair.out[1]),T.uCm.value.fromArray(W.cloth.out[0]),T.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((B,$)=>T.uMu.value[$].fromArray(B)),T.uFw.value.fromArray(W.flow),T.uFa.value.fromArray(W.flap);return}let I=Math.min(.05,H.dt||0),q=V.pel[1];if(D!=null&&I){let B=(q-D)/I;P.set(0,-(B-O)*.012,0),O+=(B-O)*Math.min(1,I*20)}else P.set(0,0,0);D=q,P.y=Math.max(-.12,Math.min(.12,P.y-O*.05));let k=H.wind||[0,0,0];P.x+=k[0],P.y+=k[1],P.z+=k[2],R.addScaledVector(P.sub(A).multiplyScalar(130).addScaledVector(R,-12),I),A.addScaledVector(R,I),A.length()>.6&&A.setLength(.6),T.uSw.value.copy(A),T.uSm.value.copy(A).multiplyScalar(.39),T.uSm.value.y-=.03*Math.hypot(A.x,A.z),T.uSw.value.y-=.12*Math.hypot(A.x,A.z),T.uCm.value.copy(T.uSm.value),T.uCt.value.copy(T.uSw.value)}}}}}var Ai=Math.PI/180,r_=.39,a_=.395,L1=Math.PI*2,wd=(i,t,e)=>Math.max(t,Math.min(e,i)),Ee=(i,t,e)=>i+(t-i)*e,br=i=>(i=wd(i,0,1),i*i*(3-2*i)),Re=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Md=(i,t)=>i.map((e,n)=>e-t[n]),o_=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function Sd(i,t,e,n,s){let r=Md(t,i),a=wd(Math.hypot(...r),Math.abs(e-n)+.02,(e+n)*.998),o=Re(r),l=o_(s,o),h=Re(s.map((p,v)=>p-o[v]*l)),d=(e*e+a*a-n*n)/(2*e*a),m=Math.sqrt(Math.max(0,1-d*d)),c=o.map((p,v)=>p*d+h[v]*m),f=i.map((p,v)=>p+c[v]*e);return[c,Re(Md(i.map((p,v)=>p+o[v]*a),f))]}var Is=i=>[0,Math.cos(i*Ai),Math.sin(i*Ai)],De={seat:.93,bb:[0,.265,.13],crank:.165,bar:[.2,.96,.53],wheel:.325,axle:.5};function Td(i,t,e,n){let s=br(t)*.09+e*.13,r=Math.sin(i)*.035*t,a=30+12*t-6*e,o=38+14*t-8*e,l=Math.sin(n*2.4)*.8,h=De.seat+s,d=s*.9,m={w:-1,hy:0,amp:1,roll:0,pt:Math.sin(i)*.05,tw:-Math.sin(i)*.06,pdrop:Math.cos(i)*.03,sp:Re([r,...Is(a).slice(1)]),ch:Re([r*.6,...Is(o+l).slice(1)]),hd:Is(8+8*t),br:.2,lo:-h,px:d},c=[r*1.5,0,0],f=c.map((p,v)=>p+m.sp[v]*.15+m.ch[v]*.225);for(let[p,v,g]of[["L",1,0],["R",-1,Math.PI]]){let y=e>.5?v>0?.25:Math.PI+.25:i+g,w=[.085*v,De.bb[1]+Math.cos(y)*De.crank-h,De.bb[2]+Math.sin(y)*De.crank-d],S=(14-16*Math.cos(y-.6))*Ai,T=[.05*v,-Math.sin(S),Math.cos(S)],E=[w[0],w[1]+.085*Math.cos(S)+.075*Math.sin(S)+.012,w[2]-.085*Math.cos(S)+.075*Math.sin(S)],_=[.078*v,-.03*m.sp[1],-.03*m.sp[2]],[u,x]=Sd(_,E,r_,a_,[.12*v,.4,1]);m["t"+p]=u,m["s"+p]=x,m["d"+p]=Re(T),m["e"+p]=Re(T),m["p"+p]=0,m["y"+p]=0;let M=[f[0]+.15*v,f[1]-.034*m.ch[1],f[2]-.034*m.ch[2]],b=[De.bar[0]*v,De.bar[1]+.035-h,De.bar[2]-d-.02],[A,R]=Sd(M,b,.25,.285,[.55*v,-.7,-.3]);m["a"+p]=A,m["f"+p]=R,m["g"+p]=.01}return m}var Qo=[[0,[.18,.96,.18],[.02,.99,.1]],[.3,[.2,.95,.2],[.04,.99,.12]],[.46,[.86,.42,.28],[.72,.5,.46]],[.62,[.8,-.45,.4],[.1,-.5,.86]],[.76,[.36,-.72,.6],[-.35,.55,.76]],[.9,[.24,.35,.9],[-.16,.95,.28]],[1,[.18,.96,.18],[.02,.99,.1]]],bd=[[.62,-.7,.35],[.36,-.1,.92]];function Ad(i,t,e,n){let s=(i%1+1)%1,r=t*Ai,a=n*Ee(3.2,11,e),o=[0,Math.cos(r),Math.sin(r)],l=[0,-Math.sin(r),Math.cos(r)],h=(w,S)=>[w[0]*S,o[1]*w[1]+l[1]*w[2],o[2]*w[1]+l[2]*w[2]],d=Math.sin(a)*.03,m=-.1*e-.12*br(1-Math.abs(s-.62)/.2)*e,c={w:-1,hy:0,amp:1,roll:0,pt:d,tw:-d,pdrop:0,sp:Re(h([0,1,-.05+m*.3],1)),ch:Re(h([0,1,m],1)),hd:Re(h([0,1,-.55*br(r/1.2)],1)),br:.3*Math.sin(n*1.3),lo:-.9},f=0;for(;f<Qo.length-2&&Qo[f+1][0]<=s;)f++;let p=Qo[f],v=Qo[f+1],g=br((s-p[0])/(v[0]-p[0])),y=Math.sin(n*2.1)*.22;for(let[w,S]of[["L",1],["R",-1]]){let T=R=>p[R].map((P,D)=>Ee(P,v[R][D],g)),E=T(1).map((R,P)=>Ee(bd[0][P]+(P===0?y*.3:P===2?y:0),R,e)),_=T(2).map((R,P)=>Ee(bd[1][P]+(P===0?-y:0),R,e));c["a"+w]=Re(h(Re(E),S)),c["f"+w]=Re(h(Re(_),S)),c["g"+w]=0;let u=Math.sin(a+(S>0?0:Math.PI)),x=(Ee(16,11,e)*u+5)*Ai,M=(Ee(26,14,e)+Ee(16,13,e)*Math.sin(a+(S>0?0:Math.PI)-1.1))*Ai,b=R=>h([.04*S,-Math.cos(R),Math.sin(R)],1);c["t"+w]=Re(b(x)),c["s"+w]=Re(b(x-M));let A=Re(b(x-M+Ee(.7,.28,e)));c["d"+w]=A,c["e"+w]=A,c["p"+w]=0,c["y"+w]=0}return c}function Ed(i,t){let e=br((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Is(Ee(3,9,e)),ch:Is(Ee(1,7,e)),hd:Is(Ee(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Ai),Math.sin(o*Ai)],r={L:[Ee(24,74,e),Ee(30,86,e)],R:[Ee(6,-24,e),Ee(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[l,h]=r[a],d=s(o,l-h+72-20*e);n["t"+a]=Re(s(o,l)),n["s"+a]=Re(s(o,l-h)),n["d"+a]=n["e"+a]=Re(d),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Re([o*Ee(.85,.42,e),Ee(.12,-.75,e)+m,o>0?Ee(0,-.5,e):Ee(.1,.6,e)]),n["f"+a]=Re([o*Ee(.7,.05,e),Ee(.3,-.05,e),Ee(.35,.9,e)]),n["g"+a]=0}return n}var l_=window.LightJoints,Gc=window.LightGait,wr=window.LightStride,c_=window.LightStand,tl=1.06,Xc=(i,t,e)=>Math.max(t,Math.min(e,i)),el=(i,t,e)=>i+(t-i)*e,Hc=i=>(i=Xc(i,0,1),i*i*(3-2*i)),Wc=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?el(r,a,e):a.map((o,l)=>el(r[l],o,e))}return n};async function Rd(i){window.LightPeople||(window.LightPeople={get:()=>({top:.9,leg:.9,topW:.8,legW:.8}),shaper:()=>null,legs:()=>1});let t=await vd(i);return{ids:t.ids,make:e=>h_(t,e)}}function h_(i,t){let e=i.make(t),n=new He,s={uInk:{value:new Qt},uBg:{value:new Qt},uTint:{value:1},uW:{value:1.1}},r=e.body.geometry.toNonIndexed(),a=r.attributes.position.count,o=new Uint8Array(a*3);for(let B=0;B<a;B++)o[B*3+B%3]=255;r.setAttribute("bc",new Oe(o,3,!0));let l=e.body.material,h=new Be({uniforms:Object.assign({},l.uniforms,s),side:ze,vertexShader:"attribute vec3 bc;varying vec3 vB;varying float vSash,vEye;"+l.vertexShader.replace(/void main\(\)\{/,"void main(){vB=bc;vSash=step(.2,glow)*step(glow,.3);{vec3 q=uLo+position*uSz;vEye=step(sway,.01)*step(.055,q.z)*step(1.41,q.y)*step(q.y,1.476)*step(abs(q.x),.08);}"),fragmentShader:`uniform sampler2D map;uniform vec3 uInk,uBg;uniform float uTint,uW;varying vec3 vB,vS;varying vec2 vU;varying float vSash,vEye;
      void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=1.-min(e.x,min(e.y,e.z));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045)){gl_FragColor=vec4(t.rgb,1.);return;}float v=max(t.r,max(t.g,t.b));vec3 c=mix(uInk,t.rgb/max(v,.25),uTint*.75);c=mix(c,uInk,.18);gl_FragColor=vec4(mix(mix(uBg,t.rgb,.16),c,l),1.);}`}),d=new Ie(r,h);d.frustumCulled=!1,n.add(d);let m=[],c=tl,f=De.bb,p=De.wheel,v=De.axle,g=De.bar,y=(B,$,Y)=>{for(let J of Y?[Y,-Y]:[0])m.push([B[0]+J,B[1],B[2]],[$[0]+J,$[1],$[2]])},w=[0,De.seat-.1,-.03],S=[0,.8,.42],T=[0,p,v],E=[0,p,f[2]-.44];y(w,f,.012),y(w,S,.012),y(S,f,.014),y(w,E,.03),y(f,E,.03),y(S,T,.035),y([0,.8,.42],[0,.96,.4],.01),y([-.2,.96,.4],[.2,.96,.4]),y([.2,.96,.4],[.2,.96,g[2]]),y([-.2,.96,.4],[-.2,.96,g[2]]),y([0,w[1],-.03],[0,w[1]+.05,-.04]);{let B=w[1]+.055,$=[[0,B,.12],[.07,B,-.1],[-.07,B,-.1]];$.forEach((Y,J)=>y(Y,$[(J+1)%3]))}let _=(B,$,Y)=>{let J=[];for(let tt of[Y,-Y])for(let ht=0;ht<28;ht++){let lt=ht/28*6.2832,pt=(ht+1)/28*6.2832;J.push([tt,Math.cos(lt)*B,Math.sin(lt)*B],[tt,Math.cos(pt)*B,Math.sin(pt)*B])}for(let tt=0;tt<$;tt++){let ht=tt/$*6.2832;J.push([0,0,0],[0,Math.cos(ht)*B,Math.sin(ht)*B])}return J},u=new He,x=new xs({color:16777215}),M=B=>new Qs(new We().setFromPoints(B.map($=>new K(...$))),x),b=[T,E].map(B=>{let $=M(_(p,10,.014));return $.position.set(...B),u.add($),$}),A=M([].concat(_(.085,5,.008),[[.03,0,0],[.03,De.crank,0],[.03,De.crank,0],[.13,De.crank,0],[-.03,0,0],[-.03,-De.crank,0],[-.03,-De.crank,0],[-.13,-De.crank,0]]));A.position.set(...f),u.add(M(m),A),u.scale.setScalar(c);let R=new He;R.add(u),R.visible=!1,n.add(R);let P=Gc.create({},tl),D=wr.create({},tl);wr.stand(D,0),wr.go(D);let O=0,V=2,F=0,H=0,W=0,I=0,q=40,k="",N=0,z=(B,$,Y)=>l_.joints({q:B,yaw:$,lo:B.lo,bank:Y||0},[0,0,0]);return{root:n,look:s,bikeMat:x,body:d,get hit(){return k},get stroke(){return H},head:()=>e.bone("head"),set(B,$,Y){let J;k="";let tt=B.yaw;O+=((B.air?1:0)-O)*(1-Math.exp(-Y/.07)),(V-=Y)<-.14&&(V=2+Math.random()*3);let ht=[0,0,0];R.visible=B.mode==="bike";let lt=Math.sin(tt),pt=Math.cos(tt);if(B.mode==="bike")F+=(B.air||B.v<.3||B.coast?0:B.v/3.4)*Y*2.1,W+=((B.dash?1:0)-W)*(1-Math.exp(-Y/.25)),J=z(Td(F,W,Hc(O),$),tt,B.bank),ht=[-lt*B.v*.035,.012*B.v,-pt*B.v*.035],N+=B.v*Y/(p*c),b[0].rotation.x=b[1].rotation.x=N,A.rotation.x=F,R.position.set(B.x,B.y,B.z),R.rotation.set(0,tt,0),u.rotation.set(-(B.tilt||0),0,B.bank||0,"ZXY");else if(B.mode==="swim"){let ft=Xc(B.v/2.4,0,1);I+=(ft-I)*(1-Math.exp(-Y/.35)),H+=Y*(B.dash?1.15:el(.25,.62,ft));let it=el(18,86,I)-(B.pitch||0)*57.3*I;q+=(it-q)*(1-Math.exp(-Y/.22)),J=z(Ad(H,q,I,$),tt,B.bank);let Mt=Math.sin($*1.7)*.05;ht=[-lt*B.v*.05+pt*Mt,.07*(1-I)-(B.vy||0)*.05,-pt*B.v*.05-lt*Mt]}else{let ft=B.v,it=Hc((ft-1.9)/.9);if(Gc.step(P,Math.min(ft,2.4),Y,B.slope||0),D.slope=B.slope||0,wr.step(D,{v:Math.max(ft,2.2),a:B.acc||0},Y),!B.air&&ft>.4&&(k=ft>2.2?D.hit:P.hit),J=it<1?z(Gc.pose(P,Math.sin($*1.7)*.4),tt):null,it>0){let It=z(wr.pose(D,{}),tt,B.bank);J=J?Wc(J,It,it):It}let Mt=Xc(1-ft/.5,0,1);Mt>0&&(J=Wc(J,c_.joints(t==="asa"?"rina":t,tt,Math.sin($*1.7)),Mt)),O>.01&&(J=Wc(J,z(Ed(B.vy||0,$),tt),Hc(O))),ht=[-lt*ft*.05,.012*ft,-pt*ft*.05]}let mt=B.mode==="swim"?B.y-.9*tl:B.mode==="bike"?B.y+Math.sin(B.tilt||0)*0:B.y;e.set(J,[B.x,mt,B.z],{dt:Y,wind:ht,blink:V<0?1:0,lid:V<0?1:0,smile:B.joy?.7:.15,mouth:0,ef:0})}}}var Ei=(i,t,e)=>Math.max(t,Math.min(e,i));function Ps(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,o=Math.round((n-t)/s)+1,l=new Float32Array(a*o);for(let m=0;m<o;m++)for(let c=0;c<a;c++)l[m*a+c]=r(i+c*s,t+m*s);let h=(m,c)=>{let f=Ei((m-i)/s,0,a-1.001),p=Ei((c-t)/s,0,o-1.001),v=f|0,g=p|0,y=f-v,w=p-g,S=g*a+v,T=l[S],E=l[S+1],_=l[S+a],u=l[S+a+1];return y+w<1?T+(E-T)*y+(_-T)*w:u+(_-u)*(1-y)+(E-u)*(1-w)},d={x0:i,z0:t,step:s,nx:a,nz:o,h:l,at:h};return h.field=d,d}function Ls(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(a,o,l,h)=>{let d=t.seen=(t.seen||0)+1;for(let m=Math.floor((a-l)/8);m<=Math.floor((a+l)/8);m++)for(let c=Math.floor((o-l)/8);c<=Math.floor((o+l)/8);c++)for(let f of t.grid.get(m+","+c)||[])f.seen!==d&&(f.seen=d,h(f))};t.solid=a=>{a.c=Math.cos(a.yaw||0),a.s=Math.sin(a.yaw||0);let o=a.r||Math.hypot(a.hx,a.hz);for(let l=Math.floor((a.x-o)/8);l<=Math.floor((a.x+o)/8);l++)for(let h=Math.floor((a.z-o)/8);h<=Math.floor((a.z+o)/8);h++){let d=l+","+h;t.grid.has(d)||t.grid.set(d,[]),t.grid.get(d).push(a)}return t.solids.push(a),a};let n=(a,o,l)=>{let h=o-a.x,d=l-a.z;return[h*a.c-d*a.s,h*a.s+d*a.c]},s=(a,o,l)=>[a.x+o*a.c+l*a.s,a.z-o*a.s+l*a.c],r=(a,o)=>a.y1+(a.slope?a.slope*Ei((o+a.hz)/(2*a.hz),0,1):0);return t.floor=(a,o,l,h)=>{let d=t.at(a,o),m=null;return e(a,o,.1,c=>{let f;if(c.r){if(Math.hypot(a-c.x,o-c.z)>c.r)return;f=c.y1}else{let[p,v]=n(c,a,o);if(Math.abs(p)>c.hx||Math.abs(v)>c.hz)return;f=r(c,v)}f>d&&f<=l+(h??.42)&&(d=f,m=c)}),t.on=m,d},t.push=(a,o,l,h)=>{let d=null,m=a.y+(h??.42),c=a.y+l;for(let f=0;f<2;f++)e(a.x,a.z,o+.1,p=>{if(p.r){if(p.y1<=m||p.y0>=c)return;let x=a.x-p.x,M=a.z-p.z,b=Math.hypot(x,M)||1e-4,A=p.r+o-b;A>0&&(a.x+=x/b*A,a.z+=M/b*A,d=[x/b,M/b]);return}let[v,g]=n(p,a.x,a.z);if(r(p,g)<=m||p.y0>=c)return;let y=Ei(v,-p.hx,p.hx),w=Ei(g,-p.hz,p.hz),S=v-y,T=g-w,E=Math.hypot(S,T);if(E>=o)return;if(E<1e-5){let x=p.hx-Math.abs(v),M=p.hz-Math.abs(g);x<M?(S=Math.sign(v)||1,T=0,E=-x):(S=0,T=Math.sign(g)||1,E=-M)}else S/=E,T/=E;let[_,u]=s(p,v+S*(o-E),g+T*(o-E));a.x=_,a.z=u,d=[S*p.c+T*p.s,-S*p.s+T*p.c]});return d},t.clear=(a,o)=>{for(let h=2;h<=18;h++){let d=h/18,m=a[0]+(o[0]-a[0])*d,c=a[1]+(o[1]-a[1])*d,f=a[2]+(o[2]-a[2])*d,p=c<t.at(m,f)+.2;if(p||e(m,f,.25,v=>{if(!(v.thin||p)&&!(c<v.y0||c>v.y1+Math.max(0,v.slope||0)))if(v.r)Math.hypot(m-v.x,f-v.z)<v.r+.2&&(p=!0);else{let[g,y]=n(v,m,f);Math.abs(g)<v.hx+.2&&Math.abs(y)<v.hz+.2&&(p=!0)}}),p)return Math.max(.12,(h-1.4)/18)}return 1},t.box=(a,o,l,h,d,m,c,f)=>{let p=(c||0)/2,v=Object.assign({hx:h,hy:d,hz:m,c:[a,o+d,l],rot:[0,Math.sin(p),0,Math.cos(p)],fric:.5,bounce:.1,R:Math.hypot(h,d,m)},f);return v.mass==null&&(v.mass=v.cone?3.2*h*h*d/.0144:h*d*m*8*24),v.home={c:v.c.slice(),rot:v.rot.slice()},t.props.push(v),v},t.ball=(a,o,l,h,d)=>{let m=Object.assign({r:h,c:[a,o+h,l],rot:[0,0,0,1],fric:.7,bounce:.6,R:h},d);return m.mass==null&&(m.mass=4*Math.PI*h*h*1.2),m.home={c:m.c.slice(),rot:m.rot.slice()},t.props.push(m),m},t.movers=[],t.mover=a=>(t.movers.push(a),a),t.basis=a=>{let[o,l,h,d]=a.rot;return[[1-2*(l*l+h*h),2*(o*l+h*d),2*(o*h-l*d)],[2*(o*l-h*d),1-2*(o*o+h*h),2*(l*h+o*d)],[2*(o*h+l*d),2*(l*h-o*d),1-2*(o*o+l*l)],a.c]},t}function Tr(i,t){let e=i.length,n=i[0].length,s=[],r=(d,m,c,f,p)=>.5*(2*m+(c-d)*p+(2*d-5*m+4*c-f)*p*p+(3*m-d-3*c+f)*p*p*p),a=d=>t?i[(d+e)%e]:i[Ei(d,0,e-1)],o=0;for(let d=0;d<(t?e:e-1);d++)for(let m=0;m<16;m++){let c=[];for(let f=0;f<n;f++)c.push(r(a(d-1)[f],a(d)[f],a(d+1)[f],a(d+2)[f],m/16));s.push(c)}return s.push(a(t?0:e-1).slice()),s.forEach((d,m)=>{m&&(o+=Math.hypot(d[0]-s[m-1][0],d[1]-s[m-1][1])),d.s=o}),{S:s,L:o,at:d=>{d=Ei(d,0,o);let m=0,c=s.length-1;for(;c-m>1;){let v=m+c>>1;s[v].s<=d?m=v:c=v}let f=(d-s[m].s)/(s[c].s-s[m].s||1),p=s[m].map((v,g)=>v+(s[c][g]-v)*f);return p.yaw=Math.atan2(s[c][0]-s[m][0],s[c][1]-s[m][1]),p},near:(d,m)=>{let c=1e9,f=0,p=null;for(let v=1;v<s.length;v++){let g=s[v-1],y=s[v],w=y[0]-g[0],S=y[1]-g[1],T=w*w+S*S||1,E=Ei(((d-g[0])*w+(m-g[1])*S)/T,0,1),_=(d-g[0]-w*E)**2+(m-g[1]-S*E)**2;_<c&&(c=_,f=g.s+(y.s-g.s)*E,p=g.map((u,x)=>u+(y[x]-u)*E))}return{d:Math.sqrt(c),s:f,p}}}}var u_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#5d8f8a",hero:"#ffe9d2",fog:.0135,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#c3b9bf",road:"#8f86a0",lamp:"#ff8a2a",warm:"#e8622c",sea:"#4f97c8",leaf:"#5a9a6c",hero:"#3a3550",fog:.0095,day:1}},d_=[[0,0,17],[0,42,15.6],[16,82,12.4],[48,100,9.4],[84,106,7.6],[106,134,5.6],[100,172,3.8],[72,200,2.4],[60,232,1.5],[60,262,1.4],[60,304,1.4]];function qc(i){let t=Tr(d_),e=Object.fromEntries(Object.entries(u_[i?"dawn":"night"]).map(([u,x])=>[u,typeof x=="string"?Es(x):x])),n=Rs(11),s=new yn,r=t.L,a=238,o=(u,x)=>Math.sin(u*.07+1.3)*Math.cos(x*.055)*1.6+Math.sin(u*.023-x*.031)*2.2,l=r-66,h=Ps(-80,-56,190,340,2,(u,x)=>{let M=t.near(u,x),b=Math.min(1,Math.max(0,(M.d-6.2)/16)),A=b*b*(3-2*b),R=t.at(M.s),P=(u-M.p[0])*Math.cos(R.yaw)-(x-M.p[1])*Math.sin(R.yaw),D=M.p[2]+P*.09+o(u,x)*A,O=M.p[2]+(Math.max(.6,D)-M.p[2])*A-.02;if(x<a-14)return O;let V=Math.min(1,(x-a+14)/20);return O+(-1-O)*V*V*(3-2*V)}),d=Ls({g:9.8,drag:.02,at:h.at}),m=[],c=u=>u<r*.32?1:u<r*.62?2:3,f=(u,x,M)=>{let b=t.at(u);return{x:b[0]+Math.cos(b.yaw)*x*M,z:b[1]-Math.sin(b.yaw)*x*M,y:b[2],yaw:b.yaw}},p=[{s:82,k:1,d:15},{s:196,k:-1,d:13.5}],v=(u,x,M)=>p.some(b=>b.k===x&&Math.abs(b.s-u)<M);s.land(h,2,(u,x,M)=>M<-.4||t.near(u,x).d<5?null:e.dim);for(let M=0;M<34;M++)for(let b=0;b<22;b++){let A=-120+M*9,R=a-6+b*9,P=[[A,0,R],[A+9,0,R],[A+9,0,R+9],[A,0,R+9]];s.line(P[0],P[1],e.sea,7,.8),(M+b)%2&&s.line(P[0],P[3],e.sea,7,.6)}let g=(u,x,M,b,A,R,P)=>{for(let D=x;D<M;D+=b){if(R&&Math.round(D/b)%2)continue;let O=f(D,u,1),V=f(Math.min(M,D+b),u,1);s.line([O.x,d.at(O.x,O.z)+.05,O.z],[V.x,d.at(V.x,V.z)+.05,V.z],A,0,P)}};g(-3,0,l,3,e.road,0,1.3),g(3,0,l,3,e.road,0,1.3),g(0,0,l,2.4,e.road,1,1.1),g(-4.6,0,l,3,e.dim),g(4.6,0,l,3,e.dim);for(let u of[58,150,262])for(let x=-2;x<=2;x++){let M=[[-1.5,0],[1.5,0],[1.5,1],[-1.5,1]].map(([b,A])=>{let R=f(u+b,x*1.15+A*.55,1);return[R.x,d.at(R.x,R.z)+.05,R.z]});s.poly(M,e.road,!0)}let y=(u,x,M,b,A,R,P)=>{for(let[D,O,V]of[[(F,H)=>u(F,H,b/2+.03),x,0],[(F,H)=>u(F,H,-b/2-.03),x,0],[(F,H)=>u(x/2+.03,H,F),b,1],[(F,H)=>u(-x/2-.03,H,F),b,1]]){let F=Math.max(1,Math.round(A*O/x));for(let H=0;H<R;H++)for(let W=0;W<F;W++){if(n()<.18)continue;let I=-O/2+(W+.5)*O/F,q=1.1+H*2.7,k=.48,N=1.05;s.poly([D(I-k,q),D(I+k,q),D(I+k,q+N),D(I-k,q+N)],e.lamp,!0,n()<.8?P:0,1.1),n()<.5&&s.line(D(I,q),D(I,q+N),e.lamp,P)}}};function w(u,x,M,b,A){let R=f(u,5.6+b/2+n()*1.4,x),P=Math.min(...[[0,0],[M/2,b/2],[-M/2,b/2],[M/2,-b/2],[-M/2,-b/2]].map(([q,k])=>d.at(R.x+q*Math.cos(R.yaw)+k*Math.sin(R.yaw),R.z-q*Math.sin(R.yaw)+k*Math.cos(R.yaw))))-.2,D=R.yaw-x*Math.PI/2,O=c(u),V=A===2?3+(n()*2|0):2,F=V*2.7+.5+Math.max(0,t.at(u)[2]-P-.4),H=Math.max(0,t.at(u)[2]-P),W=s.box(R.x,P,R.z,M,F,b,D,e.ink),I=(q,k,N)=>W(q,k+H,N);if(d.solid({x:R.x,z:R.z,hx:M/2,hz:b/2,yaw:D,y0:P,y1:P+F}),y(I,M,F,b,Math.max(2,Math.round(M/2.6)),V,O),A===2){s.box(R.x,P+F,R.z,M+.3,.5,b+.3,D,e.ink);for(let q=1;q<V;q++){let k=q*2.7+.35;s.poly([I(-M/2,k,b/2),I(-M/2,k,b/2+.9),I(M/2,k,b/2+.9),I(M/2,k,b/2)],e.ink),s.line(I(-M/2,k+.9,b/2+.9),I(M/2,k+.9,b/2+.9),e.ink);for(let N=0;N<=8;N++)s.line(I(-M/2+N*M/8,k,b/2+.9),I(-M/2+N*M/8,k+.9,b/2+.9),e.dim)}s.tube(R.x,P+F+.5,R.z,.9,.9,1.6,10,e.dim)}else{let k=F+1.5+n(),N=[W(-M/2-.5,F,-b/2-.5),W(M/2+.5,F,-b/2-.5),W(M/2+.5,F,b/2+.5),W(-M/2-.5,F,b/2+.5),W(-M/2-.5,k,0),W(M/2+.5,k,0)];s.fc=e.ink,s.quad(N[0],N[1],N[5],N[4]).quad(N[3],N[2],N[5],N[4]).tri(N[0],N[3],N[4]).tri(N[1],N[2],N[5]),s.fc=null,s.poly([N[0],N[1],N[2],N[3]],e.ink,!0).line(N[4],N[5],e.ink,0,1.3).line(N[0],N[4],e.ink).line(N[3],N[4],e.ink).line(N[1],N[5],e.ink).line(N[2],N[5],e.ink);for(let z=1;z<7;z++){let B=z/7,$=N[3].map((J,tt)=>J+(N[2][tt]-J)*B),Y=N[4].map((J,tt)=>J+(N[5][tt]-J)*B);s.line($,Y,e.dim)}}if(A===1){let q=I(-M/2,2.6,b/2),k=I(M/2,2.6,b/2),N=I(M/2,2.1,b/2+1.2),z=I(-M/2,2.1,b/2+1.2);s.quad(q,k,N,z).poly([q,k,N,z],e.warm,!0,O,1.2);for(let B=1;B<9;B++)s.line(q.map(($,Y)=>$+(k[Y]-$)*B/9),z.map(($,Y)=>$+(N[Y]-$)*B/9),e.warm,O);s.poly([I(-M*.32,2.75,b/2+.1),I(M*.32,2.75,b/2+.1),I(M*.32,3.5,b/2+.1),I(-M*.32,3.5,b/2+.1)],e.lamp,!0,O,1.4)}s.poly([I(-.45+M*.3,0,b/2+.04),I(.45+M*.3,0,b/2+.04),I(.45+M*.3,2,b/2+.04),I(-.45+M*.3,2,b/2+.04)],e.ink,!0)}for(let u of[1,-1]){let x=8;for(;x<r-100;){let M=n()<.24?1:n()<.3?2:0,b=M===2?11:7.5+n()*2.5,A=x+b/2;v(A,u,11+b/2)||w(A,u,b,M===2?8:7+n()*1.5,M),x+=b+1.6+n()*3}}let S=null;for(let u=14;u<l-6;u+=27){let x=f(u,4.1,-1),M=d.at(x.x,x.z),b=s.put(x.x,M,x.z,x.yaw);s.tube(x.x,M,x.z,.13,.1,8,6,e.ink),s.line(b(-.9,7.4,0),b(.9,7.4,0),e.ink).line(b(-.7,6.8,0),b(.7,6.8,0),e.ink),d.solid({x:x.x,z:x.z,r:.16,y0:M,y1:M+8,thin:1});let A=[-.8,0,.8].map(R=>b(R,7.45,0));S&&A.forEach((R,P)=>{let D=S[P],O=[];for(let V=0;V<=8;V++){let F=V/8;O.push([D[0]+(R[0]-D[0])*F,D[1]+(R[1]-D[1])*F-Math.sin(F*Math.PI)*.8,D[2]+(R[2]-D[2])*F])}s.poly(O,e.dim)}),S=A}for(let u=6;u<r-4;u+=19){let x=u>l,M=f(u,x?2.7:4,1),b=x?1.4:d.at(M.x,M.z),A=s.put(M.x,b,M.z,M.yaw),R=c(u);s.poly([A(0,0,0),A(0,4.4,0),A(-.5,4.9,0),A(-1.5,4.9,0)],e.ink),s.box(...A(-1.6,4.72,0),.7,.16,.3,M.yaw,e.lamp,{g:R,w:1.6});for(let P of[1.1,2.1]){let D=[];for(let O=0;O<20;O++){let V=O/20*6.283,F=A(-1.6+Math.cos(V)*P,0,Math.sin(V)*P);D.push([F[0],(x?1.4:d.at(F[0],F[2]))+.06,F[2]])}s.poly(D,e.lamp,!0,R,P<2?1.2:.8)}for(let P of[-.35,.35])s.line(A(-1.6+P,4.7,0),A(-1.6+P*5.4,.1,0),e.lamp,R,.6);d.solid({x:M.x,z:M.z,r:.1,y0:b,y1:b+5,thin:1})}for(let u=206;u<l-3;u+=3){let x=f(u,4.9,-1),M=f(u+3,4.9,-1),b=d.at(x.x,x.z),A=d.at(M.x,M.z);s.line([x.x,b+.75,x.z],[M.x,A+.75,M.z],e.ink).line([x.x,b+.5,x.z],[M.x,A+.5,M.z],e.ink).line([x.x,b,x.z],[x.x,b+.75,x.z],e.ink)}let T=(u,x,M)=>{let b=d.at(u,x);s.tube(u,b,x,.16,.1,M*.4,5,e.leaf),s.tube(u,b+M*.32,x,M*.26,M*.34,M*.24,7,e.leaf),s.tube(u,b+M*.56,x,M*.34,M*.1,M*.36,7,e.leaf,{turn:.07})};for(let u=0;u<110;u++){let x=-70+n()*240,M=-40+n()*255,b=t.near(x,M);b.d>19&&b.d<46&&T(x,M,4+n()*3)}{let u=t.at(l-4),x=u[1],M=308,b=(M-x)/2;s.box(60,1.1,(x+M)/2,6.4,.3,M-x,0,e.road),d.solid({x:60,z:(x+M)/2,hx:3.2,hz:(M-x)/2,yaw:0,y0:1,y1:1.4});for(let A=1;A<b;A++)s.line([56.8,1.41,x+A*2],[63.2,1.41,x+A*2],e.dim);for(let A=x+6;A<M;A+=8)for(let R of[57.2,62.8])s.tube(R,-3,A,.22,.22,4.1,6,e.dim);for(let A of[56.9,63.1]){s.line([A,2.3,274],[A,2.3,M],e.ink);for(let R=274;R<M;R+=4)s.line([A,1.4,R],[A,2.3,R],e.ink);d.solid({x:A,z:(274+M)/2,hx:.06,hz:(M-274)/2,yaw:0,y0:1.4,y1:2.3,thin:1})}}{let u=p[0],x=f(u.s,u.d,u.k),M=x.y,b=3,A=x.yaw-u.k*Math.PI/2;s.box(x.x,M-3,x.z,11,3+b,9,A,e.ink),d.solid({x:x.x,z:x.z,hx:5.5,hz:4.5,yaw:A,y0:M-3,y1:M+b});let R=9;for(let O=0;O<R;O++){let V=s.put(x.x,M,x.z,A),F=V(0,0,4.5+.28+(R-1-O)*.56),H=(O+1)*b/(R+1);s.box(F[0],M-1.2,F[2],3.2,1.2+H,.56,A,e.ink),d.solid({x:F[0],z:F[2],hx:1.6,hz:.28,yaw:A,y0:M-1,y1:M+H})}let P=s.put(x.x,M+b,x.z,A);for(let O of[-1.7,1.7]){let V=P(O,0,3.4);s.tube(V[0],V[1],V[2],.16,.14,3.2,6,e.warm,{g:1}),d.solid({x:V[0],z:V[2],r:.18,y0:M,y1:M+6.4,thin:1})}s.box(...P(0,3.2,3.4),4.6,.26,.34,A,e.warm,{g:1}),s.box(...P(0,2.6,3.4),3.6,.16,.24,A,e.warm,{g:1});let D=P(0,0,-1.4);m.push({x:D[0],y:M+b,z:D[2],from:[P(0,0,11.5),P(0,0,4)]});for(let[O,V]of[[-4,-2.8],[4,-2.6]]){let F=P(O,0,V);s.tube(F[0],F[1],F[2],.2,.14,2,5,e.leaf),s.tube(F[0],F[1]+1.6,F[2],1.7,.2,3.4,8,e.leaf)}}{let u=p[1],x=f(u.s,u.d,u.k),M=x.yaw-u.k*Math.PI/2,b=d.at(x.x,x.z),A=s.put(x.x,0,x.z,M);for(let P of[-3.4,3.4]){let D=A(P,0,1.5);s.box(D[0],b-1.5,D[2],.4,4.6,10,M,e.ink),d.solid({x:D[0],z:D[2],hx:.2,hz:5,yaw:M,y0:b-1.5,y1:b+3.1})}{let P=A(0,0,-3.6);s.box(P[0],b-1.5,P[2],7.2,4.6,.4,M,e.ink),d.solid({x:P[0],z:P[2],hx:3.6,hz:.2,yaw:M,y0:b-1.5,y1:b+3.1})}let R=A(0,0,-1.2);m.push({x:R[0],y:d.at(R[0],R[2]),z:R[2],from:[A(0,0,11),A(0,0,5)]});for(let P=0;P<3;P++)for(let D=0;D<6;D++){let O=A(-2.65+D*1.06+P%2*.1,0,4.4);d.box(O[0],d.at(O[0],O[2])+P*.92,O[2],.46,.45,.46,M,{col:e.warm})}}{let u=[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]];u.forEach(([x,M],b)=>{let A=1.15+b%2*.25,R=b===3?2.1:1.15;s.tube(x,-1.6,M,R*1.15,R,1.6+A,8,e.ink),d.solid({x,z:M,r:R,y0:-2,y1:A})}),m.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,273],...u.slice(0,3).map(([x,M])=>[x,1.4,M])],back:u.slice(0,3).reverse().map(([x,M])=>[x,1.4,M])}),d.gap=[{x:63.1,z:279,w:1.6}]}d.solids.filter(u=>u.thin&&u.hx===.06&&u.x>60).forEach(u=>{u.z=(281.4+308)/2,u.hz=(308-281.4)/2});for(let[u,x]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[228,1.5],[230,.5]]){let M=f(u,x,1);d.box(M.x,d.at(M.x,M.z),M.z,.2,.36,.2,M.yaw,{cone:1,col:e.warm,kick:.9})}for(let[u,x,M]of[[52,1.6,.3],[141,-1.2,.3],[170,1.4,.36]]){let b=f(u,x,1);d.ball(b.x,d.at(b.x,b.z),b.z,M,{col:e.lamp,bounce:.62,kick:1.1})}for(let[u,x,M]of[[100,2.3,3],[214,-2.2,4]])for(let b=0;b<M;b++){let A=f(u+b%2*1,x,1);d.box(A.x,d.at(A.x,A.z)+(b>>1)*.72,A.z,.38,.35,.38,A.yaw+.1*b,{col:e.ink})}if(i){let u=(x,M)=>[60+x,34+M,460];s.ring(u,30,48,e.warm,5,2.4),s.ring(u,24,48,e.lamp,5,1.4);for(let x=0;x<24;x++){let M=x/24*6.283;s.line(u(Math.cos(M)*35,Math.sin(M)*35),u(Math.cos(M)*(x%2?41:48),Math.sin(M)*(x%2?41:48)),e.lamp,5,1.6)}}else for(let u=0;u<240;u++){let x=n()*6.283,M=.12+n()*1.3,b=300,A=Math.sin(x)*Math.cos(M)*b+40,R=Math.sin(M)*b,P=Math.cos(x)*Math.cos(M)*b+130,D=.5+n()*1.1;s.line([A-D,R,P],[A+D,R,P],e.road,5,1).line([A,R-D,P],[A,R+D,P],e.road,5,1)}let E=f(r-6,0,1),_=f(r-152,0,1);return{mode:"run",P:d,pal:e,W:t,frame:s,lights:i?[]:m,props:d.props,start:i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:17,z:3,yaw:0},gate:i?{x:_.x,y:_.y,z:_.z,yaw:_.yaw,r:2.3}:{x:E.x,y:1.4,z:E.z,yaw:0,r:2.3},water:0,sound:i?"home":"real",bound:u=>{u.x=Math.max(-74,Math.min(184,u.x)),u.z=Math.max(-50,Math.min(330,u.z))},route:(u,x)=>{let M=[],b=Math.sign(x-u)||1;for(let A=u+4*b;(x-A)*b>0;A+=5*b){let R=t.at(A);M.push([R[0],R[2],R[1]])}return M}}}var Kt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f8f5e",dim:"#a9d3b6",road:"#c98b3a",lamp:"#ff7a1a",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",hero:"#23324a"}).map(([i,t])=>[i,Es(t)]));Object.assign(Kt,{fog:.0042,day:1});var f_=[[0,182],[44,156],[98,122],[136,62],[128,-8],[98,-62],[56,-112],[0,-142],[-62,-126],[-108,-82],[-100,-22],[-132,38],[-94,96],[-38,102],[-12,66],[0,24]],Ar=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Cd=(i,t)=>{let e=Math.hypot(i,t),n=1-Math.min(1,Math.max(0,(e-158)/52));return n*n*(3-2*n)*(7+Ar(i,t,0,8,34,42)+Ar(i,t,-104,-52,26,44)+Ar(i,t,64,-112,13,48)+Ar(i,t,136,62,9,34)+Ar(i,t,-120,60,10,30)+Math.sin(i*.045)*Math.cos(t*.05+1)*2.4+Math.sin(i*.02+t*.027)*2)-3.2};function Id(){let i=Tr(f_),t=[];for(let S=0;S<=64;S++){let T=i.L*S/64,E=i.at(T),_=0;for(let u=-2;u<=2;u++){let x=i.at(T+u*9);_+=Cd(x[0],x[1])/5}t.push([E[0],E[1],Math.max(1.3,_)+(S>3&&S<61?Math.max(0,Math.sin(S*.86))*1.5:0)])}let e=Tr(t),n=e.L,s=Rs(5),r=new yn,a=Ps(-216,-216,216,216,4,(S,T)=>{let E=e.near(S,T),_=Cd(S,T),u=Math.min(1,Math.max(0,(E.d-4.4)/15)),x=u*u*(3-2*u);return E.p[2]+(_-E.p[2])*x}),o=Ls({g:5.2,drag:.01,at:a.at}),l=(S,T)=>{let E=e.at(S);return{x:E[0]+Math.cos(E.yaw)*T,z:E[1]-Math.sin(E.yaw)*T,y:E[2],yaw:E.yaw}},h=(S,T)=>{let E=Math.hypot(S+104,T+52),_=Math.hypot(S-40,T+118),u=Math.hypot(S-132,T-50),x=Math.min(E,_,u);return x>78?null:x===E?Kt.red:x===_?Kt.green:Kt.blue},d=(S,T,E)=>S.map((_,u)=>_+(T[u]-_)*E);r.land(a,1,(S,T,E)=>{if(E<-.5)return null;let _=h(S,T);return _?d(Kt.dim,_,.34):Kt.dim});for(let T=-14;T<14;T++)for(let E=-14;E<14;E++){let _=T*26,u=E*26;Math.hypot(_,u)<176||r.line([_,0,u],[_+26,0,u],Kt.sea,7,.8).line([_,0,u],[_,0,u+26],Kt.sea,7,.6)}for(let S=0;S<n-2;S+=4){for(let T of[-2.7,2.7]){let E=l(S,T),_=l(Math.min(n,S+4),T);r.line([E.x,a.at(E.x,E.z)+.08,E.z],[_.x,a.at(_.x,_.z)+.08,_.z],Kt.road,0,1.5)}if(S%8===0){let T=l(S,0),E=l(S+2.4,0);r.line([T.x,a.at(T.x,T.z)+.08,T.z],[E.x,a.at(E.x,E.z)+.08,E.z],Kt.road,0,1)}}let m=[];for(let S of[118,330,505,742]){let T=l(S,0),E=a.at(T.x,T.z)-.1,_=r.box(T.x,E,T.z,4.4,.12,7,T.yaw,Kt.lamp,{slope:1.75,w:1.5});o.solid({x:T.x,z:T.z,hx:2.2,hz:3.5,yaw:T.yaw,y0:E-1,y1:E+.12,slope:1.75});for(let x=1;x<4;x++){let M=_(0,.16+x*.44,-3.5+x*1.75),b=_(-1.1,.05+(x-.35)*.44,-3.5+(x-.45)*1.75),A=_(1.1,.05+(x-.35)*.44,-3.5+(x-.45)*1.75);r.poly([b,M,A],Kt.lamp,!1,0,1.6)}let u=l(S-24,0);m.push({x:u.x,y:a.at(u.x,u.z)+1.5,z:u.z,yaw:u.yaw,r:2.5})}for(let S of[215,610,880]){let T=l(S,0);m.push({x:T.x,y:a.at(T.x,T.z)+1.5,z:T.z,yaw:T.yaw,r:2.5})}let c=(S,T,E,_,u)=>{r.tube(S,T,E,.22,.16,_*.25,5,u);for(let x=0;x<3;x++)r.tube(S,T+_*(.18+x*.24),E,_*(.27-x*.065),.04,_*.36,7,u,{turn:x*.08})},f=(S,T,E,_,u)=>{r.tube(S,T,E,.24,.14,_*.42,5,Kt.rock),r.tube(S,T+_*.34,E,_*.16,_*.33,_*.2,8,u),r.tube(S,T+_*.54,E,_*.33,_*.27,_*.22,8,u,{turn:.06}),r.tube(S,T+_*.76,E,_*.27,.05,_*.2,8,u)},p=(S,T,E,_)=>{let u=.5+s()*.4,x=.2;r.line([S,T,E],[S,T+u,E],Kt.ink,0,.8);let M=s()*3;for(let b=0;b<3;b++){let A=Math.cos(M+b*1.05)*x,R=Math.sin(M+b*1.05)*x;r.line([S-A,T+u+.05,E-R],[S+A,T+u+.05,E+R],_,0,1.2)}},v=[{x:158,z:34},{x:34,z:-146},{x:-78,z:-52}];for(let S=0;S<520;S++){let T=s()*6.283,E=Math.sqrt(s())*176,_=Math.cos(T)*E,u=Math.sin(T)*E,x=e.near(_,u),M=a.at(_,u);if(x.d<7.5||M<1||v.some(R=>Math.hypot(R.x-_,R.z-u)<11))continue;let b=h(_,u),A=5+s()*5;if(b===Kt.blue){if(s()<.12)f(_,M,u,A*.8,Kt.blue);else for(let R=0;R<4;R++){let P=_+s()*5-2.5,D=u+s()*5-2.5;e.near(P,D).d>3.4&&p(P,a.at(P,D),D,Kt.blue)}continue}if(!b&&s()<.72){s()<.6&&p(_,M,u,[Kt.lamp,Kt.red,Kt.blue][s()*3|0]);continue}b===Kt.red?f(_,M,u,A,Kt.red):c(_,M,u,A*1.2,Kt.green),o.solid({x:_,z:u,r:.34,y0:M-1,y1:M+A,thin:1})}for(let S=0;S<900;S++){let T=s()*n,E=(3.2+s()*5)*(s()<.5?1:-1),_=l(T,E),u=a.at(_.x,_.z),x=.25+s()*.35;r.line([_.x,u,_.z],[_.x+s()*.3-.15,u+x,_.z+s()*.3-.15],Kt.ink,0,.8)}for(let[S,T,E,_]of[[70,62,40,15],[-60,74,80,20],[-30,58,-60,12],[150,70,-90,18],[-170,66,-20,16]]){let u=[];for(let b=0;b<12;b++){let A=b/12*6.283,R=_*(.8+s()*.35);u.push([S+Math.cos(A)*R,T+s()*1.5,E+Math.sin(A)*R])}let x=[S+2,T-_*1.1,E],M=u.map(b=>[S+(b[0]-S)*.62,T-_*.42-s()*2,E+(b[2]-E)*.62]);u.forEach((b,A)=>{let R=u[(A+1)%12],P=M[A],D=M[(A+1)%12];r.tri([S,T+1,E],b,R).quad(b,R,D,P).tri(P,D,x),r.line(b,R,Kt.ink,5,1.3).line(P,D,Kt.rock,5).line(b,P,Kt.rock,5).line(P,x,Kt.rock,5)});for(let b=0;b<4;b++)c(S+s()*_-_/2,T+.6,E+s()*_-_/2,6,Kt.green)}for(let S=0;S<22;S++){let T=s()*6.283,E=130+s()*170,_=Math.cos(T)*E,u=Math.sin(T)*E,x=66+s()*50,M=16+s()*18,b=[Math.cos(T+1.57),Math.sin(T+1.57)],A=[];for(let R=0;R<=24;R++){let P=R/24*Math.PI,D=.32+.2*Math.abs(Math.sin(P*3.5+S));A.push([_+b[0]*Math.cos(P)*M,x+Math.sin(P)*M*D,u+b[1]*Math.cos(P)*M])}r.poly(A,Kt.cloud,!0,5,1.3)}let g=[[-44,128],[112,96],[-134,-18],[96,-120],[26,60]].map(([S,T])=>{let E=a.at(S,T),_=15;r.tube(S,E,T,1.5,.75,_,8,Kt.ink),r.tube(S,E+_,T,.95,.1,1.5,8,Kt.ink),o.solid({x:S,z:T,r:1.6,y0:E-1,y1:E+_});let u=new yn;for(let x=0;x<4;x++){let M=x*Math.PI/2,b=Math.cos(M),A=Math.sin(M),R=(P,D)=>[P*b-D*A,P*A+D*b,0];u.line(R(0,0),R(0,8),Kt.lamp,0,1.4).poly([R(0,1.5),R(1.7,1.5),R(1.7,8),R(0,8)],Kt.lamp);for(let P=1;P<6;P++)u.line(R(0,1.5+P*1.08),R(1.7,1.5+P*1.08),Kt.lamp,0,.7)}return{frame:u,x:S,y:E+_-.4,z:T+1.6,yaw:0}}),y=v.map(({x:S,z:T},E)=>{let _=e.near(S,T),u=a.at(S,T),x=_.p,M=[Kt.blue,Kt.green,Kt.red][E],b=[];for(let A=0;A<=10;A++){let R=A/10,P=x[0]+(S-x[0])*R,D=x[1]+(T-x[1])*R;b.push([P,a.at(P,D)+.1,D])}for(let A=0;A<10;A+=1)r.line(b[A],b[A].map((R,P)=>R+(b[A+1][P]-R)*.5),M,0,2);for(let A=0;A<8;A++){let R=A/8*6.283,P=S+Math.cos(R)*5.4,D=T+Math.sin(R)*5.4,O=a.at(P,D);e.near(P,D).d<4||(r.box(P,O-.5,D,.8,2.6+A%2*.9,.6,-R,Kt.rock,{g:E+1}),o.solid({x:P,z:D,r:.5,y0:O-1,y1:O+2.5,thin:1}))}return{x:S,y:u,z:T,s:_.s,col:M,from:[[x[0],x[2],x[1]]],back:[[x[0],x[2],x[1]]]}});for(let S=0;S<16;S++){let T=l(60+S*52,(s()<.5?-1:1)*(.8+s()*1.4));o.ball(T.x,a.at(T.x,T.z),T.z,.45+s()*.25,{col:[Kt.red,Kt.green,Kt.blue][S%3],bounce:.75,kick:1.3,drag:.35})}let w=l(n-3,0);return{mode:"bike",P:o,pal:Kt,W:e,frame:r,lights:y,props:o.props,rings:m,mills:g,start:{x:0,y:a.at(0,180),z:180,yaw:e.at(2).yaw},gate:{x:w.x,y:a.at(w.x,w.z),z:w.z,yaw:w.yaw,r:3.4},water:0,sound:"tria",bound:S=>{let T=Math.hypot(S.x,S.z);T>186&&(S.x*=186/T,S.z*=186/T)},route:(S,T)=>{let E=[],_=Math.sign(T-S)||1;for(let u=S+8*_;(T-u)*_>0;u+=8*_){let x=e.at(u);E.push([x[0],x[2],x[1]])}return E}}}var _e=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#5fc6ec",dim:"#1f5f8c",road:"#8fe6ff",lamp:"#ffe08a",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#3f86b4",hero:"#eafcff"}).map(([i,t])=>[i,Es(t)]));Object.assign(_e,{fog:.021,day:0});function Pd(){let i=Rs(23),t=new yn,e=new yn,n=Ps(-96,-96,96,96,4,(c,f)=>{let p=Math.hypot(c,f);return-44+Math.max(0,p-52)**1.35*.17+Math.sin(c*.09)*Math.cos(f*.08)*2.4+Math.sin(c*.031+f*.043)*3}),s=Ls({g:-.25,drag:1.6,at:n.at}),r=n.at;t.land(n,1,()=>_e.dim);for(let f=-12;f<12;f++)for(let p=-12;p<12;p++){let v=f*9,g=p*9,y=Math.sin(f*3.1+p*1.7)*3;t.line([v+y,0,g],[v+9,0,g+y],_e.road,7,.9).line([v+y,0,g],[v,0,g+9],_e.ink,7,.7)}let a=(c,f,p,v,g)=>{let y=Math.cos(v),w=Math.sin(v),S=Math.cos(g),T=Math.sin(g);return(E,_,u)=>{let x=E*S-_*T,M=E*T+_*S;return[c+x*y+u*w,f+M,p-x*w+u*y]}},o=(c,f,p,v,g,y,w)=>{let S=a(c,r(c,f)-1.4,f,p,v),T=[[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]].map(([_,u,x])=>S(_*g/2,u*w,x*y/2)),E=[S(-g/2,w*1.45,0),S(g/2,w*1.45,0)];for(let _ of[[0,1,5,4],[1,2,6,5],[3,0,4,7]])t.quad(..._.map(u=>T[u]));t.quad(T[4],T[5],E[1],E[0]),t.poly([T[0],T[1],T[2],T[3]],_e.rock,!0).poly([T[4],T[5],T[6],T[7]],_e.ink,!0).line(E[0],E[1],_e.ink);for(let[_,u]of[[0,4],[1,5],[2,6],[3,7]])t.line(T[_],T[u],_e.ink);for(let[_,u]of[[4,0],[7,0],[5,1],[6,1]])t.line(T[_],E[u],_e.ink);for(let _=0;_<3;_++){let u=-g/3+_*g/3;t.poly([S(u-.5,w*.4,-y/2-.05),S(u+.5,w*.4,-y/2-.05),S(u+.5,w*.72,-y/2-.05),S(u-.5,w*.72,-y/2-.05)],_e.lamp,!0,1+_%3)}s.solid({x:c,z:f,hx:g/2,hz:y/2,yaw:p,y0:-60,y1:r(c,f)+w*1.1})};for(let[c,f,p,v,g,y,w]of[[-44,12,.6,.16,9,7,6],[-18,30,2.1,-.2,8,7,6],[44,-8,4,.12,10,8,8],[20,-40,1.2,-.14,8,7,5.5],[12,44,5.1,.24,9,7,6]])o(c,f,p,v,g,y,w);let l=(c,f,p,v)=>{let g=a(c,r(c,f)-.5,f,p,v);t.poly([g(0,0,0),g(0,6,0),g(.5,6.7,0),g(1.8,6.7,0)],_e.ink),t.poly([g(1.4,6.6,-.3),g(2.2,6.6,-.3),g(2.2,6.6,.3),g(1.4,6.6,.3)],_e.lamp,!0,1+(c>0?1:0),1.6);for(let y of[1,1.8,2.6])t.line(g(1.8,6.5,0),g(y*1.4-.6,1,0),_e.lamp,1+(c>0?1:0),.5)};for(let c of[[-30,2,.4,.2],[-8,-10,2.8,-.14],[28,12,1.2,.26],[36,30,5.2,-.2],[-34,-34,3.3,.1],[4,22,.2,.3]])l(...c);for(let c=0;c<46;c++){let f=i()*6.283,p=14+i()*62,v=Math.cos(f)*p,g=Math.sin(f)*p,y=r(v,g)-1,w=2+i()*7,S=1.4+i()*3;t.tube(v,y,g,S,S*.55,w,6,_e.rock,{turn:i()}),t.tube(v,y+w,g,S*.55,.1,w*.25,6,_e.rock),S>2&&s.solid({x:v,z:g,r:S*.7,y0:-70,y1:y+w})}let h=[{x:-40,y:-34,z:-22},{x:40,y:-37,z:24},{x:-14,y:-13,z:52}];{let c=h[0];for(let f=0;f<4;f++){let p=5+f*.3,v=c.x+3+f*4.5;for(let g of[0,.7])t.ring((y,w)=>[v+g,c.y+w-.5,c.z+y],p,12,_e.ink,f<2?1:0,1.3);for(let g=0;g<12;g++){let y=g/12*6.283,w=Math.cos(y)*p,S=Math.sin(y)*p;t.line([v,c.y+S-.5,c.z+w],[v+.7,c.y+S-.5,c.z+w],_e.ink)}}}let d=(c,f,p)=>{let v=r(c,f),g=[c,v,f],y=Math.ceil(p/1.6);for(let w=1;w<=y;w++){let S=[c+Math.sin(w*.9+c)*.25,v+w*p/y,f+Math.cos(w*.7+f)*.25];if(e.line(g,S,_e.weed,6,1.1),w<y){let T=w%2?1:-1;e.line(S,[S[0]+.75*T,S[1]+.65,S[2]+.3*T],_e.weed,6,1),e.line([S[0]+.75*T,S[1]+.65,S[2]+.3*T],[S[0]+.1,S[1]+.9,S[2]],_e.weed,6,.8)}g=S}};for(let c=0;c<150;c++){let f=c<80,p=i()*6.283,v=f?5+i()*17:10+i()*58,g=(f?h[1].x:0)+Math.cos(p)*v,y=(f?h[1].z:0)+Math.sin(p)*v;Math.hypot(g,y)<74&&d(g,y,f?9+i()*11:4+i()*9)}for(let c=0;c<26;c++){let f=i()*6.283,p=8+i()*44,v=Math.cos(f)*p,g=Math.sin(f)*p,y=Math.max(r(v,g)+3,-34+i()*26),w=.25+i()*.3;s.box(v,y,g,w,w*1.2,w,i()*3,{col:c%3?_e.lamp:_e.ink,g:0,never:1,drag:.4,kick:.6})}let m=h.map((c,f)=>Object.assign({col:[_e.road,_e.weed,_e.jelly][f],float:1,from:f?[[c.x*.55,c.y+9,c.z*.55]]:[[-12,-26,-22],[-22,-33,-22]],back:f===0?[[-20,-30,-22]]:[[c.x*.7,c.y+10,c.z*.7]]},c));return{mode:"swim",P:s,pal:_e,frame:t,weed:e,lights:m,props:s.props,jelly:Array.from({length:20},(c,f)=>{let p=f<13,v=i()*6.283,g=p?4+i()*12:20+i()*36;return{x:(p?h[2].x:0)+Math.cos(v)*g,y:(p?h[2].y:-20)-5+i()*11,z:(p?h[2].z:0)+Math.sin(v)*g,r:.7+i()*1.2,p:i()*6}}),whale:{r:46,y:-17},fish:Array.from({length:5},(c,f)=>({n:22,r:12+f*7,y:-14-f*4.6,a:f*1.4,v:.1+.03*f})),start:{x:0,y:-7,z:-50,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,bound:c=>{let f=Math.hypot(c.x,c.z);f>72&&(c.x*=72/f,c.z*=72/f),c.y=Math.min(-.9,Math.max(r(c.x,c.z)+.9,c.y))}}}var Ld=["real","tria","athlon","home"],Dd={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},p_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Nd=i=>Ld[i.i],Yc=i=>i.lit.length>=Dd[Nd(i)].lights;function Ud(i,t){return i.done||i.lit.includes(t)||t<0||t>=Dd[Nd(i)].lights?!1:(i.lit.push(t),!0)}var Fd=i=>Object.assign(p_(),{i:Math.max(0,Ld.indexOf(i))});var nl=(i,t,e)=>Math.max(t,Math.min(e,i));var Od=.008333333333333333,Bd={x:0,y:0,z:0,w:1},Ds=(i,t)=>i<<16|t,zd=Ds(1,15),kd=Ds(2,15),m_=Ds(4,1),g_=Ds(8,2),x_=Ds(4,3),__={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function Vd(i,t,e,n,s){let r=__[e],a=new i.World({x:0,y:-t.g,z:0}),o=i.CoefficientCombineRule.Min,l=new Map,h=e==="swim";a.timestep=Od;let d=(I,q,k)=>I.setFriction(q).setRestitution(k).setFrictionCombineRule(o).setRestitutionCombineRule(o),m=I=>a.createCollider(d(I,1,1).setCollisionGroups(zd)),c=I=>({x:0,y:Math.sin(I/2),z:0,w:Math.cos(I/2)}),f=t.at.field;if(f){let I=new Float32Array(f.nx*f.nz);for(let N=0;N<f.nz;N++)for(let z=0;z<f.nx;z++)I[z*f.nz+N]=f.h[N*f.nx+z];let q=(f.nx-1)*f.step,k=(f.nz-1)*f.step;m(i.ColliderDesc.heightfield(f.nz-1,f.nx-1,I,{x:q,y:1,z:k}).setTranslation(f.x0+q/2,0,f.z0+k/2))}for(let I of t.solids){let q=(I.y1-I.y0)/2;if(!(q<=0))if(I.r)m(i.ColliderDesc.cylinder(q,I.r).setTranslation(I.x,I.y0+q,I.z));else if(I.slope){let k=[];for(let z of[-I.hx,I.hx])for(let B of[-I.hz,I.hz])k.push(z,I.y0,B,z,I.y1+(B>0?I.slope:0),B);let N=i.ColliderDesc.convexHull(new Float32Array(k));N&&m(N.setTranslation(I.x,0,I.z).setRotation(c(I.yaw||0)))}else m(i.ColliderDesc.cuboid(I.hx,q,I.hz).setTranslation(I.x,I.y0+q,I.z).setRotation(c(I.yaw||0)))}h&&s!==null&&m(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let p=t.g>0?t.g:1;for(let I of t.props){I.c=I.home.c.slice(),I.rot=I.home.rot.slice();let[q,k,N]=I.c,z=I.rot,B=i.RigidBodyDesc.dynamic().setTranslation(q,k,N).setRotation({x:z[0],y:z[1],z:z[2],w:z[3]}).setLinearDamping((t.drag||0)+(I.drag||0)).setAngularDamping((t.drag||0)+(I.drag||0)+.15).setCcdEnabled(!!I.r).setGravityScale(I.g==null||!t.g?1:I.g/t.g),$=I.body=a.createRigidBody(B),Y=J=>a.createCollider(d(J,I.fric,I.bounce).setCollisionGroups(kd),$);if(I.r){let J=.6666666666666666*I.mass*I.r*I.r;Y(i.ColliderDesc.ball(I.r).setMassProperties(I.mass,{x:0,y:0,z:0},{x:J,y:J,z:J},Bd))}else I.cone?(Y(i.ColliderDesc.cuboid(I.hx,.02,I.hz).setTranslation(0,.02-I.hy,0).setMass(I.mass*.65)),Y(i.ColliderDesc.cone(I.hy-.02,I.hx*.72).setTranslation(0,.02,0).setMass(I.mass*.35))):Y(i.ColliderDesc.cuboid(I.hx,I.hy,I.hz).setMass(I.mass));l.set($.handle,I),I.vol=I.r?4.19*I.r**3:I.cone?I.hx*I.hz*I.hy*2:I.hx*I.hy*I.hz*8,I.half=I.r||I.hy,I.was={x:0,y:0,z:0},$.sleep()}let v=I=>{let q=a.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(I.x,I.y+I.hy,I.z).setRotation(c(I.yaw||0)));return a.createCollider(d(i.ColliderDesc.cuboid(I.hx,I.hy,I.hz),1,.2).setCollisionGroups(zd),q),q},g=t.movers.map(I=>{let q=I(0);return[I,q&&v(q)]}),y=h?0:(r.tall-r.low-2*r.r)/2,w=h?0:r.low+r.r+y,S=a.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+w,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),T=a.createCollider(d(h?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(y,r.r),0,0).setMass(r.mass).setCollisionGroups(h?x_:m_),S),E=h?T:a.createCollider(d(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-w,0).setCollisionGroups(g_),S),_=h?null:new i.Ball(r.foot),u=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),x={x:0,y:-1,z:0},M={R:i,W:a,me:S,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},b=I=>{let q=I.parent()&&l.get(I.parent().handle);return!q||!D.has(q)};function A(I,q){let k=a.castShape(I,Bd,x,_,0,w-r.foot+q,!0,void 0,void 0,void 0,S,b);if(!k)return null;let N=I.y-k.time_of_impact-r.foot,z=k.normal1;u.origin=I;let B=a.castRayAndGetNormal(u,w+q+.3,!0,void 0,void 0,void 0,S,b);if(B){let Y=I.y-B.timeOfImpact;Math.abs(Y-N)<.14&&(N=Y,z=B.normal)}let $=(B&&Math.abs(I.y-B.timeOfImpact-N)<1e-6?B:k).collider.parent();return{y:N,n:z,b:$&&l.get($.handle)||null,o:$}}let R=()=>{let I=!1;return a.contactPairsWith(T,()=>{I=!0}),I};function P(I,q){let k=null;return a.contactPairsWith(E,N=>{let z=N.parent(),B=z&&l.get(z.handle);if(!B||k)return;let $=!1;if(a.contactPair(E,N,tt=>{tt.numContacts()>0&&($=!0)}),!$)return;let Y=S.translation(),J=z.translation();(J.x-Y.x)*I+(J.z-Y.z)*q>0&&(k=B)}),k}let D=new Set,O=(I,q)=>{for(let k=0;k<I.body.numColliders();k++)I.body.collider(k).setCollisionGroups(q)};function V(I,q,k,N,z){if(I.mass>6||I.half>.45)return;let B=(q.x*k.x+q.z*k.z)/N;M.time-I.seen<.05||(I.v0=B,I.jam=0),I.seen=M.time,!((I.jam+=z)<.1)&&(B<N*.8&&B-I.v0<.1&&(I.over=.7,D.add(I),O(I,Ds(2,7))),I.v0=B,I.jam=0)}let F=I=>{let q=I.parent()&&l.get(I.parent().handle);return!!q&&q.half>.38};M.sight=(I,q)=>{let k={x:q[0]-I[0],y:q[1]-I[1],z:q[2]-I[2]},N=a.castRay(new i.Ray({x:I[0],y:I[1],z:I[2]},k),1,!0,void 0,void 0,void 0,S,F);return N?Math.max(.12,N.timeOfImpact-.08):1};function H(I,q){let k=I.body,N=k.translation(),[z,B,$]=t.basis({rot:Object.values(k.rotation())}),Y=(I.r||I.hx)/2,J=(I.r||I.hy)/2,tt=(I.r||I.hz)/2,ht=Math.abs(z[1])*Y+Math.abs(B[1])*J+Math.abs($[1])*tt;for(let lt=0;lt<8;lt++){let pt=lt&1?Y:-Y,mt=lt&2?J:-J,ft=lt&4?tt:-tt,it={x:N.x+z[0]*pt+B[0]*mt+$[0]*ft,y:N.y+z[1]*pt+B[1]*mt+$[1]*ft,z:N.z+z[2]*pt+B[2]*mt+$[2]*ft},Mt=nl((s-it.y+ht)/(2*ht),0,1);if(!Mt)continue;let It=k.velocityAtPoint(it),Ct=I.mass/8,jt=Mt*I.vol/8*1e3*t.g,Ht=Math.min(.12,9*q*Math.sqrt(Mt));k.applyImpulseAtPoint({x:-It.x*Ct*Ht*.2,y:Math.min(jt,Ct*t.g*8)*q-It.y*Ct*Ht,z:-It.z*Ct*Ht*.2},it,!0)}}M.go=(I,q,k)=>{let N=Math.max(1,Math.round(k/Od)),z=k/N,B={land:0,hit:0};a.timestep=z,M.push=0;for(let $=0;$<N;$++){let Y=S.translation(),J=S.linvel(),tt=J.x,ht=J.y,lt=J.z,pt=Math.hypot(q.x,q.z),mt=pt>.1?P(q.x/pt,q.z/pt):null;M.touch=mt,mt&&!h&&V(mt,J,q,pt,z);for(let it of D)(it.over-=z)<=0&&(D.delete(it),O(it,kd));let ft=r.push/r.mass*z;if(h){q.kick&&!$&&(tt+=q.kick[0],ht+=q.kick[1],lt+=q.kick[2]);let it=1-Math.exp(-z*q.soft),Mt=(q.x-tt)*it,It=(q.y-ht)*it,Ct=(q.z-lt)*it;if(mt){let jt=Math.hypot(Mt,It,Ct),Ht=jt>ft?ft/jt:1;Mt*=Ht,It*=Ht,Ct*=Ht,M.push=Math.min(jt,ft)/z*r.mass}tt+=Mt,ht+=It,lt+=Ct}else{M.off-=z,q.up&&!$&&(M.on&&M.on.body.applyImpulseAtPoint({x:0,y:-r.mass*q.up,z:0},{x:Y.x,y:Y.y-w,z:Y.z},!0),ht=q.up+Math.max(0,ht*.6),M.ground=!1,M.on=null,M.off=.12);let it=M.off>0?null:A(Y,M.ground?r.stick:.03),Mt=Y.y-w,It=0,Ct=0;if(it&&(M.ground||ht<=.5)&&it.n.y>.35){M.ground||(B.land=Math.max(B.land,-ht),it.b&&it.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,ht),z:0},{x:Y.x,y:it.y,z:Y.z},!0),M.ground=!0,ht=0),M.n=it.n,M.on=it.b;let Z=0;if(it.o&&!it.o.isFixed()){let Yt=it.o.velocityAtPoint({x:Y.x,y:it.y,z:Y.z});It=Yt.x,Z=Yt.y,Ct=Yt.z}let oe=nl(-(it.n.x*(tt-It)+it.n.z*(lt-Ct))/it.n.y,-12,12),qt=nl((it.y-Mt)*900+(oe+Z-ht)*60,e==="bike"?-t.g:-90,160);ht+=qt*z,it.b&&it.o.applyImpulseAtPoint({x:0,y:-r.mass*nl(qt+t.g,0,30)*z,z:0},{x:Y.x,y:it.y,z:Y.z},!0)}else M.ground=!1,M.on=null,M.n={x:0,y:1,z:0},ht-=t.g*z,q.cut&&ht>1.6&&(ht-=14*z);let jt=q.x+It-tt,Ht=q.z+Ct-lt,ye=Math.hypot(jt,Ht),pe=mt?Math.min(ft,q.acc*z):(M.ground?q.acc:q.air)*z,me=ye>pe?pe/ye:1;mt&&(M.push=Math.min(ye,pe)/z*r.mass),tt+=jt*me,lt+=Ht*me}S.setLinvel({x:tt,y:ht,z:lt},!0),M.on&&M.on.body&&M.on.body.wakeUp();for(let it of g){let Mt=it[0](M.time+z),It=it[1];if(!Mt||!It){It&&a.removeRigidBody(It),it[1]=Mt?v(Mt):null;continue}It.setNextKinematicTranslation({x:Mt.x,y:Mt.y+Mt.hy,z:Mt.z}),It.setNextKinematicRotation(c(Mt.yaw||0))}for(let it of t.props){let Mt=it.body;Mt.isSleeping()||(!h&&s!=null&&Mt.translation().y-it.R<s&&H(it,z),it.was=Mt.linvel())}if(a.step(),M.time+=z,mt&&!h&&mt.mass<=6){let it=S.linvel(),Mt=q.x/pt,It=q.z/pt,Ct=tt*Mt+lt*It,jt=Ct*r.mass/(r.mass+mt.mass)-ft,Ht=it.x*Mt+it.z*It;Ct>0&&Ht<jt&&!R()&&S.setLinvel({x:it.x+Mt*(jt-Ht),y:Math.min(it.y,Math.max(ht,0)),z:it.z+It*(jt-Ht)},!0)}for(let it of t.props){let Mt=it.body;if(Mt.isSleeping())continue;let It=Mt.translation(),Ct=Mt.rotation(),jt=Mt.linvel();it.c[0]=It.x,it.c[1]=It.y,it.c[2]=It.z,it.rot=[Ct.x,Ct.y,Ct.z,Ct.w];let Ht=Math.hypot(jt.x-it.was.x,jt.y-it.was.y+t.g*z,jt.z-it.was.z);Ht>.5&&Math.hypot(It.x-I.x,It.z-I.z)<14&&(B.hit=Math.max(B.hit,Ht)),(It.y<-90||!Number.isFinite(It.y))&&M.back(it)}}return W(I),B};let W=I=>{let q=S.translation(),k=S.linvel();I.x=q.x,I.y=q.y-w,I.z=q.z,I.vx=k.x,I.vy=k.y,I.vz=k.z,I.air=!h&&!M.ground};return M.move=(I,q)=>{S.setTranslation({x:I.x,y:I.y+w,z:I.z},!0),q&&(S.setLinvel({x:0,y:0,z:0},!0),M.ground=!1,M.off=0,M.on=null)},M.back=I=>{let{c:q,rot:k}=I.home;I.c=q.slice(),I.rot=k.slice(),I.body.setTranslation({x:q[0],y:q[1],z:q[2]},!0),I.body.setRotation({x:k[0],y:k[1],z:k[2],w:k[3]},!0),I.body.setLinvel({x:0,y:0,z:0},!0),I.body.setAngvel({x:0,y:0,z:0},!0)},M.free=()=>{for(let I of t.props)I.body=null;a.free()},M}var Ri=(i,t,e)=>Math.max(t,Math.min(e,i)),Er=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},y_={real:()=>qc(!1),tria:Id,athlon:Pd,home:()=>qc(!0)},v_={run:1.9,bike:3.4,swim:3};function Gd(i,t){let e=y_[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,space:Vd(t,e.P,e.mode,n,e.water)}}var vn=(i,t,e)=>i.ev.push({type:t,v:e});function Zc(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function $c(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,a=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){vn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==a)&&i.space.move(e)}var Kc=(i,t)=>{t.land>.8&&vn(i,"land",t.land),t.hit>0&&vn(i,"bump",t.hit)};function M_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Zc(n,t,e),n.warm=Ri(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let a=5.4+1.3*n.warm;n.coy=n.air?n.coy-e:.12;let o=0;n.buf>0&&n.coy>0&&(o=4.8,n.buf=n.coy=0,vn(i,"jump")),Kc(i,i.space.go(n,{x:t.x*a,z:t.z*a,acc:22,air:7,up:o,cut:!t.hold},e));let l=Math.hypot(n.vx,n.vz),h=n.yaw;n.acc+=((l-n.v)/e-n.acc)*Math.min(1,e*8),n.v=l;let d=r>.1&&l<1?Math.atan2(t.x,t.z):l>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=Er(n.yaw,d)*Math.min(1,e*12),n.bank+=(Ri(Er(h,n.yaw)/e*l*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let m=Math.sin(n.yaw),c=Math.cos(n.yaw);n.slope+=((s.at(n.x+m,n.z+c)-s.at(n.x-m,n.z-c))/2-n.slope)*Math.min(1,e*6),$c(i,e)}function S_(i,t,e){let n=i.b,s=i.w,r=s.P,a=Math.min(1,Math.hypot(t.x,t.z));Zc(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let o=0,l=0;if(a>.1){o=Er(n.yaw,Math.atan2(t.x,t.z));let w=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),S=Ri(o*5,-w,w)*e;n.yaw+=S,l=S/e*n.v*.055}n.bank+=(Ri(l,-.55,.55)-n.bank)*Math.min(1,e*7);let h=n.boost>0?15:10.5,d=a*h*(Math.abs(o)>1.2?.35:1);n.coast=a<.1,n.air||(n.v+=Ri(d-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5)*e)-n.slope*r.g*.32*e,n.v=Ri(n.v,0,18));let m=0;n.buf>0&&!n.air&&(m=3.6,n.buf=0,vn(i,"jump"));let c=Math.sin(n.yaw),f=Math.cos(n.yaw),p=n.v;Kc(i,i.space.go(n,{x:c*n.v,z:f*n.v,acc:45,air:3,up:m},e));let v=n.vx*c+n.vz*f;v<n.v*.6&&(p>5&&vn(i,"bump",p),n.v=Math.max(a>.1?1.2:0,v));let g=(r.floor(n.x+c*.6,n.z+f*.6,n.y)-r.floor(n.x-c*.6,n.z-f*.6,n.y))/1.2;n.slope+=((n.air?0:Ri(g,-1,1))-n.slope)*Math.min(1,e*9);let y=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(y-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(w=>{n.boost<1&&Math.hypot(w.x-n.x,w.z-n.z)<w.r+.6&&Math.abs(n.y+.8-w.y)<w.r&&(n.boost=1.6,w.hit=i.t,vn(i,"ring",w))}),$c(i,e)}function b_(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Zc(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let l=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*l,Math.sin(n.pitch),Math.cos(n.yaw)*l]).map(d=>d*4.2),vn(i,"swish")}let a=3.7;Kc(i,i.space.go(n,{x:t.x*a,y:(t.y||0)*a+(s>.1?0:.12),z:t.z*a,soft:s>.1?1.9:.9,kick:r},e)),$c(i,e);let o=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(o,n.vy),o>.25){let l=n.yaw;n.yaw+=Er(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Ri(Er(l,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,o)):0)-n.pitch)*Math.min(1,e*4)}var w_={run:M_,bike:S_,swim:b_};function Hd(i,t,e,n){if(i.over)return;let s=i.b,r=i.w;i.t+=n,w_[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),r.lights.forEach((l,h)=>{if(t.lit.includes(h))return;(l.float?Math.hypot(l.x-s.x,l.y-s.y,l.z-s.z):Math.abs(l.y-s.y)<2.5?Math.hypot(l.x-s.x,l.z-s.z):99)<v_[s.mode]&&Ud(t,h)&&(s.joy=2.5,vn(i,"light",h),Yc(t)&&vn(i,"open"))});let a=r.gate,o=Math.hypot(a.x-s.x,a.up?a.y-s.y:0,a.z-s.z);o<a.r*.9&&Math.abs(a.y-s.y)<4?Yc(t)?(i.over=!0,vn(i,"gate")):i.near||(i.near=!0,vn(i,"shut",r.lights.length-t.lit.length)):o>a.r+3&&(i.near=!1)}function Wd(i,t){let e=null,n=1e9;i.w.lights.forEach((r,a)=>{if(t.lit.includes(a))return;let o=Math.hypot(r.x-i.b.x,r.z-i.b.z);o<n&&(n=o,e={x:r.x,y:r.y+(r.float?0:1.2),z:r.z,n:a})});let s=i.w.gate;return e||{x:s.x,y:s.y+(s.up?0:1.6),z:s.z,n:-1}}var Jc=127.27272727272727,qd="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",rS=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),Xd=.1;function Yd(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,a=null,o=0,l=null,h=0,d=()=>r||(r=fetch(n).then(c=>{if(!c.ok)throw new Error(n+" "+c.status);return c.arrayBuffer()}).then(c=>new Promise((f,p)=>i.decodeAudioData(c,f,p))).then(c=>{let f=c.getChannelData(0),p=0,v=0;for(let g=0;g<c.sampleRate*.25;g++){let y=Math.abs(f[g]);y>v&&(v=y,p=g)}o=p/c.sampleRate+.45-5e-4,a=c}).catch(c=>{throw r=null,c})),m=(c,f)=>{let p=i.currentTime;c.g.gain.cancelScheduledValues(p),c.g.gain.setTargetAtTime(0,p,f/3),c.s.stop(p+f*2)};return{load:d,async play(c=0,f=.05){let p=++h;if(await d(),p!==h)return;l&&m(l,.15);let v=i.createBufferSource(),g=i.createGain(),y=i.currentTime+.02;c=Math.max(0,c)%Jc,v.buffer=a,v.loop=!0,v.loopStart=o+Xd,v.loopEnd=o+Xd+Jc,v.connect(g),g.connect(s),g.gain.setValueAtTime(0,y),g.gain.linearRampToValueAtTime(1,y+f),v.start(y,o+c),l={s:v,g,t:y,at:c}},stop(c=.8){h++,l&&(m(l,c),l=null)},volume(c,f=.3){s.gain.setTargetAtTime(c,i.currentTime,f/3)},get now(){return l?(l.at+Math.max(0,i.currentTime-l.t))%Jc:null}}}var T_={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},jc={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Zd(){let i=null,t,e,n=null,s=!0,r="",a=null,o=!1,l=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let v=i.createDynamicsCompressor();t.connect(v),v.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let g=e.getChannelData(0),y=0;for(let w=0;w<g.length;w++)y=y*.6+(Math.random()*2-1)*.4,g[w]=y}i.resume()}catch{i=null}},h=()=>{a||(a=Yd(i,t,{dir:"music/"})),o=!0,a.play(0,1.2).then(()=>{o?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):a.stop(.1)}).catch(()=>{})},d=()=>{if(o=!1,a&&a.stop(),n){let v=n;n=null,v.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>v.all.forEach(g=>{try{g.stop()}catch{}}),2500)}},m=v=>{if(r=v,!i||!s)return;d();let g=i.createGain(),y=i.currentTime,w=[];g.gain.value=0,g.gain.setTargetAtTime(1,y,1.6),g.connect(t);let S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=v==="athlon"?520:1300;let T=i.createGain();S.connect(T),T.connect(g),T_[v].forEach((x,M)=>{for(let b of[-3,4]){let A=i.createOscillator(),R=i.createGain(),P=i.createOscillator(),D=i.createGain();A.type=M?"triangle":"sine",A.frequency.value=x/(M?1:2),A.detune.value=b,R.gain.value=.017,P.frequency.value=.05+M*.023+(b>0?.011:0),D.gain.value=.013,P.connect(D),D.connect(R.gain),A.connect(R),R.connect(S),A.start(),P.start(),w.push(A,P)}});let E=i.createBufferSource(),_=i.createBiquadFilter(),u=i.createGain();E.buffer=e,E.loop=!0,_.type="lowpass",_.frequency.value=jc[v][0],u.gain.value=jc[v][1],E.connect(_),_.connect(u),u.connect(g),E.start(),w.push(E),n={g,all:w,n:u,f:_,k:v,ch:T},h()},c=(v,g,y,w,S)=>{let T=i.currentTime+g,E=i.createOscillator(),_=i.createGain();E.type=S||"sine",E.frequency.value=v,_.gain.setValueAtTime(0,T),_.gain.linearRampToValueAtTime(w,T+.012),_.gain.exponentialRampToValueAtTime(1e-4,T+y),E.connect(_),_.connect(t),E.start(T),E.stop(T+y+.05)},f=(v,g,y,w)=>{let S=i.currentTime,T=i.createBufferSource(),E=i.createBiquadFilter(),_=i.createGain();T.buffer=e,T.playbackRate.value=.8+Math.random()*.4,E.type="bandpass",E.frequency.value=v,E.Q.value=w||.8,_.gain.setValueAtTime(y,S),_.gain.exponentialRampToValueAtTime(1e-4,S+g),T.connect(E),E.connect(_),_.connect(t),T.start(S,Math.random()),T.stop(S+g)},p=()=>i&&s&&i.state==="running";return{start:l,world:m,stop:d,get tune(){return a&&a.now},get on(){return s},set(v){s=v,v?(l(),r&&m(r)):i&&(d(),i.suspend())},hide(v){i&&(v?i.suspend():s&&i.resume())},speed(v){p()&&n&&n.n.gain.setTargetAtTime(jc[n.k][1]*(1+v*.32),i.currentTime,.2)},step(v){p()&&f(170+Math.random()*60,.09,.1+v*.025,1.1)},jump(){p()&&f(520,.22,.1)},land(v){p()&&f(110,.2,Math.min(.5,.12+v*.04),.9)},bump(v){p()&&f(260+Math.random()*200,.12,Math.min(.4,.1+v*.04),2)},swish(){p()&&f(380,.7,.22,.5)},ring(){p()&&(f(1400,.7,.2,.6),c(587,0,.6,.06),c(880,.07,.7,.06))},lamp(v){if(!p())return;let g=[523.3,659.3,784,1046.5,1318.5];for(let y=0;y<=v+1;y++)c(g[y],y*.11,1.5,.12),c(g[y]*2,y*.11,.7,.03)},gate(){p()&&[261.6,392,523.3,659.3,784,1046.5].forEach((v,g)=>c(v,g*.09,2.2,.08,"triangle"))}}}var A_="vendor/rapier.js",eh=null,ae=i=>document.getElementById(i),Jd="triathlon-worlds-v1",Qc=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,E_=i=>Math.atan2(Math.sin(i),Math.cos(i)),lh={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},jd={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF"},R_={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},nh=new URLSearchParams(location.search),ai=ld(),Ne=Zd(),Ae={world:"real",who:"rina",sound:!0};try{Object.assign(Ae,JSON.parse(localStorage.getItem(Jd))||{})}catch{}nh.get("world")&&(Ae.world=nh.get("world"));lh[Ae.world]||(Ae.world="real");jd[Ae.who]||(Ae.who="rina");var Qd=()=>{try{localStorage.setItem(Jd,JSON.stringify(Ae))}catch{}},oi=null,tf=null,Te=null,Xn=null,sl=null,pn="load",rl=0,ih=0,sh=0,$d={},Rr=(i,t)=>{ae("say").textContent=i,ae("say").style.opacity=1,sh=t||3},ch=()=>{for(let[i,t]of[["worlds","world"],["who","who"]])for(let e of ae(i).children)e.setAttribute("aria-pressed",e.dataset.v===Ae[t]);ae("snd").textContent=Ae.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057"};function C_(i){let t=document.documentElement;t.style.setProperty("--bg",Qc(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Qc(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Qc(i.bg)}function hh(){Te&&Te.space.free(),Xn=Fd(Ae.world),Te=Gd(Ae.world,eh),oi.reset(),oi.world(Te),C_(Te.w.pal),ai.reset(Te.b),ae("dots").innerHTML=Te.w.lights.map(()=>"<i></i>").join(""),nf()}function ef(){sl=$d[Ae.who]||($d[Ae.who]=tf.make(Ae.who)),oi.setHero(sl)}var nf=()=>{[...ae("dots").children].forEach((i,t)=>{i.className=t<Xn.lit.length?"on":""}),ae("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${Xn.lit.length} / ${Te.w.lights.length}`)},uh=hd({canvas:ae("cv"),stick:ae("stick"),button:ae("act"),on:()=>pn==="play",look:(i,t)=>ai.look(i,t)});function sf(){Ae.sound&&(Ne.start(),Ne.world(Te.w.sound)),pn="play",document.body.className="play",ae("top").hidden=!0;for(let i of["bar","near","act"])ae(i).hidden=!1;ae("act").textContent=lh[Ae.world][2],document.activeElement.blur(),ai.reset(Te.b),Rr(R_[Te.b.mode][matchMedia("(pointer:coarse)").matches?1:0],7)}function al(i){pn="top",uh.calm(),document.body.className="",ae("top").hidden=!1;for(let t of["bar","near","act"])ae(t).hidden=!0;ae("say").style.opacity=0,ae("lead").textContent=i||ae("lead").dataset.v,Ne.stop&&Ne.on&&I_(),hh(),ae("go").focus({preventScroll:!0})}var I_=()=>{try{Ne.stop()}catch{}},Kd={light:i=>{nf(),Ne.lamp(Xn.lit.length),Xn.lit.length<Te.w.lights.length&&Rr(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u3042\u3068${Te.w.lights.length-Xn.lit.length}\u3064`)},open:()=>Rr("\u706F\u304C3\u3064\u3068\u3082\u3063\u305F\u3002\u9580\u304C\u958B\u3044\u305F",5),shut:i=>Rr(`\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u304C\u3042\u3068${i}\u3064`),splash:()=>{Ne.swish(),Rr("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Ne.jump(),land:i=>Ne.land(i),bump:i=>Ne.bump(i),swish:()=>Ne.swish(),ring:()=>Ne.ring(),gate:()=>{Ne.gate(),pn="end",setTimeout(()=>al("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}};function rh(i){rl+=i;let t=Te.b;if(pn==="play"){let e=uh.read();t.mode!=="swim"&&e.qe&&ai.look(-e.qe*1.9*i,0),Hd(Te,Xn,ai.steer(e,t.mode),i),ai.step(t,e,i);for(let n of Te.ev.splice(0))Kd[n.type]&&Kd[n.type](n.v);Ne.speed(t.v)}sl.set({...t,joy:t.joy>0},rl,i),pn==="play"&&sl.hit&&t.mode==="run"&&!t.air&&Ne.step(t.v),sh>0&&(sh-=i)<=0&&(ae("say").style.opacity=0)}function ah(i){if(ai.place(oi.cam,Te,i,pn==="top",rl),oi.draw(Te,Xn,rl,i),pn!=="play")return;let t=Wd(Te,Xn),e=Te.b,n=Math.hypot(t.x-e.x,t.z-e.z,e.mode==="swim"?t.y-e.y:0),s=e.mode==="swim"&&Math.abs(t.y-e.y)>4?t.y>e.y?"\uFF08\u4E0A\u306E\u307B\u3046\uFF09":"\uFF08\u4E0B\u306E\u307B\u3046\uFF09":"";ae("dist").textContent=`${t.n<0?"\u9580":"\u706F"}\u307E\u3067 ${Math.round(n)}m${s}`,ae("arw").setAttribute("transform",`rotate(${(-E_(Math.atan2(t.x-e.x,t.z-e.z)-ai.yaw)*57.2958).toFixed(1)})`)}var oh=2,il=0,th=0,dh=()=>oi.size(innerWidth,innerHeight,oh);function rf(i){requestAnimationFrame(rf);let t=i-ih,e=Math.min(.05,t/1e3);ih=i,!(document.hidden||!Te)&&(++th>40&&t<300&&(il+=(t-il)*.04,il>30&&oh>.8&&th>100&&(oh-=.4,th=0,il=0,dh())),rh(e),ah(e))}ae("worlds").innerHTML=Object.entries(lh).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");ae("who").innerHTML=Object.entries(jd).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");ae("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||pn!=="top")return;let e=t.parentNode.id==="who"?"who":"world";Ae[e]!==t.dataset.v&&(Ae[e]=t.dataset.v,Qd(),ch(),e==="who"?ef():hh())});ae("go").addEventListener("click",()=>{pn==="top"&&sf()});ae("back").addEventListener("click",()=>al());ae("snd").addEventListener("click",()=>{Ae.sound=!Ae.sound,Qd(),ch(),Ne.set(Ae.sound),Ae.sound&&Ne.world(Te.w.sound),ae("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&pn==="play"&&al()});addEventListener("resize",()=>oi&&dh());document.addEventListener("visibilitychange",()=>Ne.hide(document.hidden));ae("piano").textContent=qd;(async()=>{ch();try{oi=od(ae("cv"))}catch{ae("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([Rd("frame.bin?v=1"),import(new URL(A_,location.href).href)]);tf=i,eh=t.default,await eh.init()}catch(i){ae("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}Ae.sound||Ne.set(!1),dh(),hh(),ef(),pn="top",ae("go").disabled=!1,ae("go").textContent="\u3053\u306E\u4E16\u754C\u3078\u5165\u308B",window.__tri={V:oi,C:ai,inp:uh,tick:rh,draw:ah,play:sf,title:al,snd:Ne,get G(){return Te},get S(){return Xn},get mode(){return pn}},nh.has("still")?(rh(1/60),ah(1/60)):requestAnimationFrame(i=>{ih=i,rf(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
