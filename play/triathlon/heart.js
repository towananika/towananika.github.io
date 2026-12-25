(()=>{var b0=Object.create;var Xh=Object.defineProperty;var w0=Object.getOwnPropertyDescriptor;var A0=Object.getOwnPropertyNames;var S0=Object.getPrototypeOf,T0=Object.prototype.hasOwnProperty;var Yh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Sn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var E0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of A0(t))!T0.call(i,s)&&s!==e&&Xh(i,s,{get:()=>t[s],enumerable:!(n=w0(t,s))||n.enumerable});return i};var Tn=(i,t,e)=>(e=i!=null?b0(S0(i)):{},E0(t||!i||!i.__esModule?Xh(e,"default",{value:i,enumerable:!0}):e,i));var il=Sn((aw,nl)=>{(function(i){"use strict";let t=(u,d,g)=>u.map((A,x)=>A+d[x]*(g??1)),e=(u,d)=>u.map((g,A)=>g-d[A]),n=(u,d)=>u[0]*d[0]+u[1]*d[1]+u[2]*d[2],s=u=>{let d=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/d,u[1]/d,u[2]/d]},r=(u,d)=>[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]],a=(u,d,g)=>u.map((A,x)=>A+(d[x]-A)*g),c=(u,d,g)=>u+(d-u)*g,l=(u,d,g)=>Math.max(d,Math.min(g,u)),o={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function p(u,d,g){let A=s(a(d,s(t(u,d,.42)),g)),x=n(A,u),h=l(x,-.342,.588),v=s(r(u,[1,0,0])),w=e(A,u.map(M=>M*x)),b=n(w,v)>.02?s(w):v;return s(t(b.map(M=>M*Math.sqrt(1-h*h)),u,h))}function m(u,d){let g=u.q,A=s(g.sp),x=(P,R,N)=>{let H=[Math.cos(R),N||0,-Math.sin(R)],j=n(P,H);return s(e(H,[P[0]*j,P[1]*j,P[2]*j]))},h=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),v=x(A,g.pt||0,(g.pdrop||0)*.6),w={};w.pel=[0,0,0],w.wai=t(w.pel,A,o.lo);let b=s(g.ch),M=x(b,g.tw||0,-(g.pdrop||0)*.5),y=r(M,b),f=s(g.hd);w.che=t(w.wai,b,o.up),w.nec=t(t(w.che,s(a(b,f,.4)),o.neck),y,.008),w.hea=t(t(w.nec,f,o.head*.92),[0,0,1],.012);for(let[P,R]of[["L",1],["R",-1]]){let N=g["g"+P]||0,H=s(g["a"+P]),j=Math.max(0,H[1]+.25);w["sh"+P]=t(t(t(w.che,M,(o.sh-j*.022)*R),b,-.034+j*.05+(g.br||0)*.02),y,N),w["el"+P]=t(w["sh"+P],H,o.ua);let q=s(g["f"+P]);w["wr"+P]=t(w["el"+P],q,o.fa),w["fd"+P]=q,w["ha"+P]=t(w["wr"+P],q,.075),w["hi"+P]=t(t(w.pel,h,o.hip*R),A,-.03);let $=s(g["t"+P]),D=s(g["s"+P]);w["kn"+P]=t(w["hi"+P],$,o.thigh),w["an"+P]=t(w["kn"+P],D,o.shin);let at=g["p"+P],et=g["y"+P]||0,V=[Math.sin(et),0,Math.cos(et)],rt=s(e(V,[D[0]*n(V,D)*.3,D[1]*n(V,D)*.3,D[2]*n(V,D)*.3])),J=g["d"+P]?s(g["d"+P]):p(D,V,l(at,0,1)),it=s(r([1,0,0],J));!g["d"+P]&&it[1]>0&&Math.abs(it[1])>.02&&at<.2&&it.forEach((vt,ft)=>it[ft]=-vt);let dt=n(it,D)<0?it.map(vt=>-vt):it;w["fw"+P]=J,w["so"+P]=dt,w["tw"+P]=g["e"+P]?s(g["e"+P]):s(t(J,dt,-.62*l(at,0,1)*(D[2]<-.1&&D[1]<-.5?1:.25))),w["he"+P]=t(t(w["an"+P],J,-.052),dt,o.ank),w["ba"+P]=t(t(w["an"+P],J,.098),dt,o.ank),w["to"+P]=t(w["ba"+P],w["tw"+P],.062),w["b0"+P]=w["he"+P],w["b1"+P]=t(w["ba"+P],dt,.004),w["b2"+P]=w["to"+P]}let _=9;for(let P of["b0L","b1L","b2L","b0R","b1R","b2R"])_=Math.min(_,w[P][1]);u.lo!=null&&(_=u.lo);let E=g.w>=0?c(w.anL[2],w.anR[2],g.w):0,S=Math.cos(u.yaw),I=Math.sin(u.yaw),U=Math.cos(u.bank||0),O=Math.sin(u.bank||0),G=P=>{let R=P[1]-_,N=P[0]*U-R*O,H=P[0]*O+R*U,j=P[2]-E;return[N*S+j*I+d[0],H,-N*I+j*S+d[2]]},F=G([0,0,0]),z=P=>e(G(P),F),k={},W=/^(so|fw|tw|fd)[LR]$/;for(let P in w)k[P]=W.test(P)?z(w[P]):G(w[P]);k.low=_,k.up=z(A),k.left=z(v),k.cu=z(b),k.cl=z(M),k.cf=z(y),k.pf=z(r(v,A)),k.hu=z(f);let X=g.hy||0,Q=[Math.sin(X),0,Math.cos(X)],Z=n(f,Q);return k.hf=z(s(e(Q,f.map(P=>P*Z)))),k.bodyL=z([1,0,0]),k.ground=[d[0],0,d[2]],k}i.LightJoints={L:o,joints:m},typeof nl<"u"&&nl.exports&&(nl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Ff=Sn((ow,sl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Yh<"u"&&il();function s(r,a,c,l){let o=l!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,p=c||0,m=Object.assign({},o,{ch:[o.ch[0],o.ch[1],o.ch[2]-.012*p],br:.25*p});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof sl<"u"&&sl.exports&&(sl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var Bf=Sn((cw,rl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,c=.098,l=9.8,o=.052,p=.062,m=(R,N,H)=>Math.max(N,Math.min(H,R)),u=(R,N,H)=>R+(N-R)*H,d=R=>(R=m(R,0,1),R*R*(3-2*R)),g=R=>(R%1+1)%1,A=R=>{let N=Math.hypot(...R)||1;return R.map(H=>H/N)},x=(R,N,H)=>A(R.map((j,q)=>u(j,N[q],H)));function h(R,N){let H=0;for(;H<R.length-2&&R[H+1][0]<=N;)H++;let j=R[H],q=R[H+1],$=R[H-1]||[2*j[0]-q[0],j[1]],D=R[H+2]||[2*q[0]-j[0],q[1]],at=q[0]-j[0],et=m((N-j[0])/at,0,1),V=(q[1]-$[1])/(q[0]-$[0])*at,rt=(D[1]-j[1])/(D[0]-j[0])*at,J=et*et,it=J*et;return(2*it-3*J+1)*j[1]+(it-2*J+et)*V+(-2*it+3*J)*q[1]+(it-J)*rt}let v={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},w=R=>Math.min(.62+.205*R,1.6+.051*R),b=R=>Math.min(.95,.59+.055*R),M=5.4,y=(n+s)*.997,f=64,_=.17,E=-.27,S=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function I(R,N){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},v,R),size:N||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:_,b:2,g:!0},R:{z:E,b:22,g:!0}}}}function U(R,N){let H=S[0],j=S[1],q=d(N),$=u(H.px,j.px,q);R.on=!1,R.set=q,R.f.L.z=_-$,R.f.R.z=E-$,R.slope=0,R.load=1,R.f.L.b=u(H.bL,j.bL,q),R.f.R.b=u(H.bR,j.bR,q),R.px=$*R.size}function O(R){R.on=!0,R.t=0,R.ph=.5,R.acc=.9,R.f.L.g=!0,R.f.R.g=!1,R.f.L.len=R.f.L.z+.5,R.f.L.z0=R.f.L.z,R.f.R.u0=.5,R.f.L.b0=null}let G=(R,N,H,j)=>4+1.55*Math.max(0,R-5.5)+Math.atan(N/l)/t+Math.atan(.0049*H*Math.abs(H)/l)/t+j*(j>0?26:17),F=R=>-.05-.27*Math.max(0,R.acc)+.16*Math.max(0,-R.acc)+(R.CL||b(R.v))*.47,z=R=>d(Math.max(0,R.acc)/.5),k=3.9;function W(R,N,H){let j=Math.max(0,N.v)/R.size;R.t+=H,R.v=j,R.acc+=(m((N.a||0)/M,-.6,1)-R.acc)*(1-Math.exp(-H/.1)),R.slope+=((N.slope||0)-R.slope)*(1-Math.exp(-H/.15)),R.tired=N.tired||0;let q=R.slope;R.SL=u(w(j),Math.min(w(j),Math.max(.6,j/k)),R.on?z(R):0)*R.st.len*(1-.6*q)*(1-.22*m((Math.abs(N.bend||0)-.35)/.65,0,1)),R.CL=b(j)*(1+1.2*q)*(1+.1*R.tired),R.sd=m(R.CL/(2*R.SL),.12,.42);let $=j*H,D=R.ph;R.hit="";let at=N.hop;if(R.pre=0,R.leap){let et=R.leap;R.sd=et.c2/2,R.ph+=H*(1-et.c2)/2/et.tf,Math.floor(R.ph*2)>et.n&&(R.leap=null,R.abs=1,R.absT=et.tf)}else{let et=m(R.sd*2,.05,.98),V=g(R.ph*2);if(R.abs&&V>et&&(R.abs=0),at&&at.id!==R.did&&R.on){let J=at.d/R.size,it=g(et-V),dt=Math.max(0,Math.round(J/R.SL-it)),vt=(it+dt)*R.SL;vt>.12&&(R.SL*=m(J/vt,.84,1.18)),dt===0&&V<et&&(R.pre=1,R.preT=at.tf)}R.ph+=$/(2*R.SL);let rt=g(R.ph*2);R.pre&&rt>=et&&(R.leap={tf:at.tf,c2:et,n:Math.floor(R.ph*2)},R.did=at.id,R.pre=0)}for(let et of["R","L"]){let V=et==="R"?0:.5,rt=g(R.ph+V),J=g(D+V),it=R.f[et];rt<J&&(it.g=!0,it.out=!1,it.z=F(R),it.z0=it.z,it.len=R.CL,R.hit=et==="R"?"right":"left",R.n++),it.g&&(it.z-=$,it.s=m((it.z0-it.z)/it.len,0,1),(it.out||it.z<=it.z0-it.len||rt>=Math.max(R.sd,.44))&&(it.g=!1,it.u0=Math.min(rt,.6)))}}let X=(R,N)=>(N*15+4*(1-d(R/.25)))*(1-d((R-.3)/.2))+(58+8*N)*Math.pow(d((R-.34)/.86),1.05);function Q(R,N,H,j,q){let $=Math.atan(q||0);j-=R*(q||0);let D,at,et,V;do D=N*t-$,at=R-c*Math.cos(D)+a*Math.sin(D)-H,et=j-(c*Math.sin(D)+a*Math.cos(D)+.004),V=Math.hypot(at,et),N+=.4;while(V>y&&at<0&&N<f);let rt=V>y;return V=m(V,.3,y),{th:(Math.atan2(at,et)+Math.acos(m((n*n+V*V-s*s)/(2*n*V),-1,1)))/t,out:rt,kn:180-Math.acos(m((n*n+s*s-V*V)/(2*n*s),-1,1))/t,b:D}}function Z(R,N){N=N||{};let H=R.st,j=R.v,q=Math.max(0,R.acc),$=Math.max(0,-R.acc),D=N.tired||0,at=R.on&&N.dig||0,et=at*(1-D*.28),V=z(R),rt=R.on?d((at-.62)/.34)*(1-D*.25)*(1-.6*V):0,J=N.br||0,it=R.slope,dt=R.sd,vt=m(j/6.5,0,1.1),ft=g(R.ph),Tt=S[0],bt=S[1],wt=H.rd||{},tt=Vt=>u(Tt[Vt],bt[Vt]+(wt[Vt]||0),R.set),At=R.on?d(R.t/.42):0,L=Math.cos(e*2*ft),ct=R.on?m(.35+j/4,0,1):0,Et=G(j*R.size,R.acc*M*R.size,N.wind==null?j*R.size:N.wind,it)+H.lean+15*V+2.2*L*vt,Bt=Et*.93-3*L*vt+D*4+et*1.5-J*2.2,xt=Math.min(Et*.42,22)-4+D*2.5*(1+Math.sin(e*2*ft)*.8)-J*1.5*(at+D)+H.head,se=.17*ct*H.twist*Math.cos(e*(ft-.8))*(1+q*.5+et*.2),Ht=-se*(1.75+.95*et+.45*rt+.4*D),Ot=R.SL/Math.max(1.2,j),B=g(ft*2),T=m(dt*2,.05,.98),nt=Ot*T,_t=R.leap?R.leap.tf:Ot-nt,gt=R.leap?Math.sin(Math.PI*m((B-T)/(1-T),0,1)):0,Ct=l*_t/2,Mt=.835-.085*q-.012*D,ht=(B-T)/(1-T)*_t,mt=Vt=>Math.min(.1,l*Vt/2*nt/Math.PI*1.1),Lt=Math.min(.05,Ct*nt/Math.PI*1.25+.006)*H.bounce*(1+D*.3),Ut=d(B/T),Y=R.pre?u(Lt,Math.max(Lt,mt(R.preT)),Ut):R.abs?u(Math.max(Lt,mt(R.absT)),Lt,Ut):Lt,pt=Math.sin(Math.PI*m(B/T,0,1));R.load=R.on?B<T?1+Y*Math.pow(Math.PI/nt,2)/l*pt:0:1;let St=B<T?Mt-Y*pt:Mt+(Ct*ht-l*ht*ht/2)*(R.leap?1:H.bounce);Et+=3*gt,Bt-=2*gt,At<1&&(Et=u(tt("sp"),Et,At),Bt=u(tt("ch"),Bt,At),xt=u(tt("hd"),xt,At),se=u(tt("pt"),se,At),Ht=u(tt("tw"),Ht,At),St=u(tt("Y"),St,At));let Rt=B<T?Math.sin(Math.PI*B/T):0,It=ft<.5?-1:1,Pt=It*(.022*Rt*vt+.03*D*Math.sin(Math.PI*B))*At,Zt=It*.07*Rt*vt*At,yt={w:-1,hy:0,ph:ft,amp:1,roll:0,pt:se,tw:Ht,pdrop:Zt,px:R.on?0:R.px||0},ne=(Vt,ue)=>[Vt,-Math.cos(ue),Math.sin(ue)],Gt=(25+5.6*Math.min(j,7.6))*H.knee*(1-D*.13)+q*6+et*(19-15*V)+rt*9+it*90,Nt=(52+10*Math.min(j,7.4))*H.kick*(1-D*.07)-q*24+et*8+rt*6;for(let[Vt,ue,Ge]of[["R",-1,0],["L",1,.5]]){let pe=R.f[Vt],Wn=g(ft+Ge),ai=[Math.sin(ue*.05),0,Math.cos(.05)],oi=-.03*Math.sin(Et*t)-Math.sin(se)*r*ue,fs=St-.03*Math.cos(Et*t),Oe,dn,pn;yt["y"+Vt]=ue*.05;let ds=Pe=>[ai[0]*Math.cos(Pe),-Math.sin(Pe),Math.cos(Pe)];if(pe.g){R.on&&(pe.b=R.n<1&&Vt==="L"?u(pe.b0=pe.b0==null?pe.b:pe.b0,62,d((pe.s||0)/.95)):X(pe.s||0,q)+60*it*(1-d((pe.s||0)/.3)));let Pe=Q(pe.z,pe.b,oi,fs,it);Oe=Pe.th,dn=Pe.kn,pn=ds(Pe.b),pe.th=Oe,pe.kn=dn,pe.ba=Pe.b,pe.out=Pe.out&&R.on&&pe.z<0,yt["e"+Vt]=[ai[0],it-.02,1],yt["p"+Vt]=m(Pe.b/1.1,0,1)}else{let Pe=pe.u=m((Wn-(pe.u0||0))/(1-(pe.u0||0)),0,1),C=.17*ct*H.twist*Math.cos(e*(Ge-.8+(ue<0,0)))*(1+q*.5),K=Q(F(R),X(0,q)+60*it,-.03*Math.sin(Et*t)-Math.sin(C)*r*ue,Mt-.03,it),ut={th:pe.th,kn:pe.kn};if(ut.th==null){let re=Q(pe.z,pe.b,oi,fs,it);ut.th=pe.th=re.th,ut.kn=pe.kn=re.kn}let ot=Math.max(Gt,K.th+8),lt=Math.max(Nt,ut.kn+10);Oe=h([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*rt],[.3,u(ut.th,ot,.36-.05*rt)],[.55,ot*.94],[.68,ot],[.84,u(ot,K.th,.45)],[1,K.th],[1.1,K.th-9]],Pe),dn=h([[-.1,ut.kn-4],[0,ut.kn],[.14,u(ut.kn,lt,.6-.12*rt)],[.36,lt],[.56,lt*.9],[.76,u(lt,K.kn,.55)],[.92,Math.max(9,u(lt,K.kn,.97))],[1,K.kn],[1.1,K.kn+6]],Pe),gt&&(Wn>.5?(Oe+=20*gt,dn=Math.max(8,dn-6*gt)):(Oe-=9*gt,dn+=16*gt));let Dt=pe.ba==null?pe.b*t:pe.ba,Wt=K.b,Ft=.045*Math.sin(Math.PI*m(Pe,0,1)),kt=0,Kt,$t;do{let re=(Oe-dn)*t,qt=re+(88-36*Math.exp(-Pe*9))*t;pn=x(x([ai[0]*.8,-Math.cos(qt),Math.sin(qt)],ds(Dt),1-d(Pe/.22)),ds(Wt),d((Pe-.66)/.34)),$t=x([ai[0],it-.02,1],pn,d(Pe/.16));let oe=fs-n*Math.cos(Oe*t)-s*Math.cos(re),Ee=Math.hypot(pn[0],pn[2]),ve=-a*Ee*(pn[2]<0?-1:1);Kt=Math.min(oe+ve-o*pn[1],oe+ve+c*pn[1],oe+ve+c*pn[1]+p*$t[1])-Ft-it*(oi+n*Math.sin(Oe*t)+s*Math.sin(re)),Kt<0&&(Oe+=Math.min(3,-Kt*90),dn+=Math.min(6,-Kt*180))}while(Kt<-.001&&++kt<14);yt["p"+Vt]=.2,yt["e"+Vt]=$t}yt["d"+Vt]=pn,yt["t"+Vt]=ne(-ue*.05+ue*.03*D,Oe*t),yt["s"+Vt]=ne(-ue*.015,(Oe-dn)*t);let wi=Math.cos(e*(Wn-.29)),An=wi*(1+.3*et*(1-wi*wi)),Gi=-ue*(N.bend||0),Vi=(14+26*vt+q*15+et*25+rt*12)*H.arm*(1-D*.16)*(Gi>0?1+.22*Gi:1+.32*Gi),$s=P(R,Vt),li=-13-27*V+Vi*(1-.24*V)*An+(An>0?3:0)-4*et,ps=93+H.elbow+(11+24*et)*Math.max(0,An)+11*Math.min(0,An)-14*Math.exp(-Math.pow((An+.1)/.35,2))-D*6-et*10*Math.max(0,-An),tr=.16+.12*Math.max(0,-An)+D*.16+H.out+.12*Math.max(0,Gi)+.2*gt,ms=R.on?d(R.t/.3):0;li=u($s[0],li,ms),tr=u($s[1],tr,ms),ps=u($s[2],ps,ms);let Jr=(li+ps)*t;li*=t,yt["a"+Vt]=[ue*tr,-Math.cos(li),Math.sin(li)],yt["f"+Vt]=[-ue*u(.05,.42,m(.5+An*.5,0,1))*u(.3,1,ms),-Math.cos(Jr),Math.sin(Jr)],yt["g"+Vt]=An*.03*vt}return yt.br=J*.9+D*.7+at*.25,yt.lo=-St,yt.sp=[Pt,Math.cos(Et*t),Math.sin(Et*t)],yt.ch=[-Pt*.7+(N.turn||0),Math.cos(Bt*t),Math.sin(Bt*t)],yt.hd=[Pt*.3+Math.sin(e*ft)*(.03*D+.05*D*at),Math.cos(xt*t),Math.sin(xt*t)],yt}let P=(R,N)=>S[0].arm["a"+N].map((H,j)=>u(H,S[1].arm["a"+N][j]+(R.st.rd&&j!==1?j?R.st.rd.el||0:(N==="L"?-1:1)*(R.st.rd.arm||0):0),R.set));i.LightStride={create:I,stand:U,go:O,step:W,pose:Z,STYLE:v,AMAX:M,stepLen:w,contact:b,lean:G},typeof rl<"u"&&rl.exports&&(rl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var Nf=Sn((hw,al)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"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",30],up:[186,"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",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=l=>r[l]||(r[l]=Int8Array.from(typeof atob=="function"?atob(t[l][1]):Buffer.from(t[l][1],"base64").toString("binary"),o=>o.charCodeAt(0)));function c(l,o){let p=a(l),m=t[l][0],u=Math.max(0,Math.min(m-1.001,o*t[l][2])),d=Math.floor(u),g=u-d,A=h=>(p[d*s+h]+(p[(d+1)*s+h]-p[d*s+h])*g)/126,x={pL:0,pR:0};return e.forEach((h,v)=>{x[h]=[A(v*3),A(v*3+1),A(v*3+2)]}),n.forEach((h,v)=>{x[h]=A(e.length*3+v)*2}),x}i.LightActs={at:c,secs:l=>t[l][0]/t[l][2]},typeof al<"u"&&al.exports&&(al.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var Uf=Sn((uw,ol)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,v)=>Object.assign({},v==="body"?t:v==="wear"?n:e,(s[h]||{})[v]);function a(h,v){let w=Math.pow(h.H/159,.35),b=v.leftUpperLeg[1],M=v.leftFoot[1],y=v.leftLowerLeg[1],f=v.neck[1],_=v.head[1],E=(h.H/100-w*(1.59-_)-M*w)/((y-M)*h.leg*h.shin+(b-y)*h.leg+(f-b)*h.tor+(_-f)*h.nk),S=(w+E)/2,I={hips:[E*h.hi*1.045,E*h.tor,E*(1+(h.hi-1)*.8)],spine:[E*h.wa*1.03,E*h.tor,E*(1+(h.wa-1)*.9)],chest:[E*(h.wa+h.ch)/2*1.05,E*h.tor,E*h.ch*1.05],upperChest:[E*h.ch*1.05,E*h.tor,E*h.ch*1.05],neck:[E*(1+(h.ch-1)*.4),E*h.nk,E],head:[w,w,w]};for(let U of["left","right"])I[U+"Shoulder"]=[E*(1+(h.sh-h.ch)*2.2+(h.ch-1)),E,E],I[U+"UpperArm"]=[E*h.arm,E*h.gA,E*h.gA],I[U+"LowerArm"]=[E*h.arm,E*h.gF,E*h.gF],I[U+"Hand"]=[S,S,S],I[U+"UpperLeg"]=[E*h.gT,E*h.leg,E*h.gT],I[U+"LowerLeg"]=[E*h.gC,E*h.leg*h.shin,E*h.gC],I[U+"Foot"]=I[U+"Toes"]=[w,w,w];return I}let c=(h,v,w)=>{let b=a(r(h,"body"),v),M=v.leftUpperLeg[1],y=v.leftLowerLeg[1],f=v.leftFoot[1];return((M-y)*b.leftUpperLeg[1]+(y-f)*b.leftLowerLeg[1]+f*b.leftFoot[1])/M/w};function l(h,v,w,b,M){let y=a(r(h,"body"),b),f=c(h,b,M),_=v.length,E={},S=[],I=[];v.forEach((Z,P)=>{E[Z]=P,S[P]=w[Z]==null?-1:E[w[Z]],I[P]=y[Z].map(R=>R/M)});let U=v.map(Z=>b[Z]),O=v.map(()=>[0,0,0]),G=["left","right"].map(Z=>({u:E[Z+"UpperLeg"],l:E[Z+"LowerLeg"],f:E[Z+"Foot"],t:E[Z+"Toes"],b:[b[Z+"Toes"][0],0,b[Z+"Toes"][2]]})),F=(Z,P,R)=>{let N=P*12,H=[0,0,0];for(let j=0;j<3;j++)H[j]=Z[N+j*4]*R[0]+Z[N+j*4+1]*R[1]+Z[N+j*4+2]*R[2]+Z[N+j*4+3];return H},z=(Z,P,R)=>{let N=P*12,H=U[P];for(let j=0;j<3;j++)Z[N+j*4+3]=R[j]-(Z[N+j*4]*H[0]+Z[N+j*4+1]*H[1]+Z[N+j*4+2]*H[2])},k=(Z,P,R,N)=>{let H=P*12,j=R[1]*N[2]-R[2]*N[1],q=R[2]*N[0]-R[0]*N[2],$=R[0]*N[1]-R[1]*N[0],D=R[0]*N[0]+R[1]*N[1]+R[2]*N[2],at=1/(1+D),et=[D+j*j*at,j*q*at-$,j*$*at+q,j*q*at+$,D+q*q*at,q*$*at-j,j*$*at-q,q*$*at+j,D+$*$*at];for(let V=0;V<3;V++){let rt=Z[H+V],J=Z[H+4+V],it=Z[H+8+V];for(let dt=0;dt<3;dt++)Z[H+dt*4+V]=et[dt*3]*rt+et[dt*3+1]*J+et[dt*3+2]*it}},W=(Z,P)=>[Z[0]-P[0],Z[1]-P[1],Z[2]-P[2]],X=Z=>Math.hypot(Z[0],Z[1],Z[2]),Q=Z=>{let P=X(Z)||1;return[Z[0]/P,Z[1]/P,Z[2]/P]};return Z=>{let P=G.map(H=>F(Z,H.u,U[H.u])),R=G.map(H=>F(Z,H.f,H.b));for(let H=0;H<_;H++){let j=H*12,q=S[H],$=U[H],D=O[H];if(q<0){let at=F(Z,H,$);D[0]=at[0],D[1]=at[1],D[2]=at[2]}else{let at=q*12,et=U[q];for(let V=0;V<3;V++)D[V]=O[q][V]+Z[at+V*4]*($[0]-et[0])+Z[at+V*4+1]*($[1]-et[1])+Z[at+V*4+2]*($[2]-et[2])}for(let at=0;at<3;at++)for(let et=0;et<3;et++)Z[j+at*4+et]*=I[H][et];z(Z,H,D)}let N=[0,1,2].map(H=>(f*(P[0][H]+P[1][H])-O[G[0].u][H]-O[G[1].u][H])/2);for(let H=0;H<_;H++)for(let j=0;j<3;j++)O[H][j]+=N[j],Z[H*12+j*4+3]+=N[j];return G.forEach((H,j)=>{let q=O[H.u],$=O[H.l],D=O[H.f],at=F(Z,H.f,H.b),et=X(W($,q)),V=X(W(D,$)),rt=[0,1,2].map(L=>f*R[j][L]+D[L]-at[L]),J=W(rt,q),it=Math.min(X(J),(et+V)*.9998),dt=Q(J),vt=W($,q),ft=vt[0]*dt[0]+vt[1]*dt[1]+vt[2]*dt[2],Tt=Q(vt.map((L,ct)=>L-dt[ct]*ft)),bt=(et*et+it*it-V*V)/(2*it),wt=Math.sqrt(Math.max(0,et*et-bt*bt)),tt=q.map((L,ct)=>L+dt[ct]*bt+Tt[ct]*wt),At=q.map((L,ct)=>L+dt[ct]*it);k(Z,H.u,Q(W($,q)),Q(W(tt,q))),k(Z,H.l,Q(W(D,$)),Q(W(At,tt))),z(Z,H.u,q),z(Z,H.l,tt);for(let L of[H.f,H.t])for(let ct=0;ct<3;ct++)Z[L*12+ct*4+3]+=At[ct]-D[ct]}),Z}}let o=h=>{let v=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/v,h[1]/v,h[2]/v]},p=(h,v,w)=>o(h.map((b,M)=>b+(v[M]-b)*w));function m(h,v){let w=r(v,"move"),b=Object.assign({},h),M=Math.PI/180;for(let[_,E]of[["L",1],["R",-1]])b["a"+_]=p([E*.2,-.97,.05],h["a"+_],w.arm),b["f"+_]=p([E*.05,-.96,.27],h["f"+_],w.arm);b.sp=p([0,1,0],h.sp,w.body),b.ch=p([0,1,0],h.ch,w.body),b.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*w.turn;let y=w.head*M,f=b.hy;b.hd=o(h.hd.map((_,E)=>_+[Math.sin(f),0,Math.cos(f)][E]*Math.tan(y)));{let _=Math.hypot(b.hd[0],b.hd[2]),E=Math.atan2(_,b.hd[1]),S=26*M,I=S*Math.tanh(E/S),U=_>1e-4?Math.sin(I)/_:0;b.hd=[b.hd[0]*U,Math.cos(I),b.hd[2]*U]}return b}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),d=(h,v,w)=>{let b=Object.assign({},h);for(let M in v){let y=v[M],f=h[M];b[M]=Array.isArray(y)?Array.isArray(f)?o(f.map((_,E)=>_+(y[E]-_)*w)):y:typeof f=="number"||f==null?(f||0)+(M==="hy"||M==="pt"||M==="tw"?u(y-(f||0)):y-(f||0))*w:y}return b},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},A=null;function x(h,v,w){let b=i.LightActs,M=r(v,"move"),y=b.secs("wait"),f=1.6,_=(w*M.tempo+40-M.late)%(y+f),E=Math.min(1,_/1.2,Math.max(0,y-_)/1.2);if(E<=0)return h;let S=E*E*(3-2*E),I=b.at("wait",_),U=Object.assign({},h);A=A||b.at("wait",0);for(let O in g){let G=S*g[O]*(O==="sp"||O==="ch"?M.body:O==="hd"?1:M.arm);U[O]=o(h[O].map((F,z)=>F+(I[O][z]-A[O][z])*G))}return U.hy=(h.hy||0)+.5*Math.tanh(u(I.hy-A.hy)*M.turn/.5)*S,U.tw=(h.tw||0)+u(I.tw-A.tw)*S*M.body*.6,U}i.LightPeople={TABLE:s,get:r,scales:a,legs:c,shaper:l,move:m,blend:d,sway:x},typeof ol<"u"&&ol.exports&&(ol.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var Of=Sn((fw,ll)=>{(function(i){"use strict";let e=Math.PI*2,n=(h,v,w)=>Math.max(v,Math.min(w,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},c=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),l=(h,v)=>({wear:v||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:c(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:c(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),o=(h,v)=>{let w=Math.cos(v),b=Math.sin(v),M=h[1]*w-h[2]*b;h[2]=h[1]*b+h[2]*w,h[1]=M};function p(h,v,w,b){let M=Math.max(1,Math.ceil(b/.006)),y=b/M,f=e*a.f,_=v.on&&v.v>.8?n(v.load,0,4)-1:0,E=v.tired||0;for(let G=0;G<M;G++)h.sv+=(_*9.8-f*f*h.s-2*a.z*(1-E*.3)*f*h.sv)*y,h.s+=h.sv*y,h.h+=(h.s-h.h)*(1-Math.exp(-y/.045));let S=Math.PI/180,I=n(h.s,-.035,.045),U=n(h.h,-.035,.045),O=1+E*.4;o(w.ch,I*a.chest*O*S),o(w.hd,U*a.nod*O*S);for(let G of r)w["f"+G][1]-=I*a.arm;return h.br=-I*a.sh,w}function m(h,v,w,b,M){let y=h.o,f=y.l;h.a||(h.a=v.slice());let _=Math.max(1,Math.ceil(M/.008)),E=M/_,S=h.a,I=0;for(let U=0;U<3;U++)I=Math.max(I,Math.abs(v[U]-S[U]));if(I>.5){h.a=v.slice();return}h.w||(h.w=h.x.map(U=>U.map((O,G)=>O+S[G])));for(let U=1;U<=_;U++){let O=v.map((F,z)=>S[z]+(F-S[z])*U/_),G=O;for(let F=0;F<2;F++){let z=h.w[F],k=h.v[F],W=z.slice();for(let Q=0;Q<3;Q++){let Z=O[Q]-(Q===1?f*(F+1):0),P=(Q===1?-9.8:0)+w[Q]*y.drag*(1+F*.35)-b[Q]-y.c*k[Q]-y.k*(z[Q]-Z);k[Q]+=P*E,z[Q]+=k[Q]*E}let X=Math.hypot(z[0]-G[0],z[1]-G[1],z[2]-G[2])||1;if(X>f)for(let Q=0;Q<3;Q++)z[Q]=G[Q]+(z[Q]-G[Q])*f/X;for(let Q=0;Q<3;Q++)k[Q]=n((z[Q]-W[Q])/E,-9,9);G=z}}h.a=v.slice();for(let U=0;U<2;U++)for(let O=0;O<3;O++)h.out[U][O]=h.w[U][O]-v[O]+(O===1?f*(U+1):0)}let u=(h,v)=>h>0?v*Math.tanh(h/v):h;function d(h,v,w){h.out.forEach((b,M)=>{let y=h.o.l/.17*(M+1),f=b[0]*v+b[2]*w,_=b[0]*w-b[2]*v,E=u(f,.022*y),S=Math.sign(_)*u(Math.abs(_),.055*y);b[0]=E*v+S*w,b[2]=E*w-S*v,b[1]=u(b[1],.03*y+.6*Math.max(0,-E))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function A(h,v,w,b){let M=Math.max(w,g.idle),y=Math.hypot(v[0],v[2]),f=Math.min(1,b*6),_=h.flow;if(y>.05){_[0]+=(v[0]/y-_[0])*f,_[1]+=(v[2]/y-_[1])*f;let S=Math.hypot(_[0],_[1])||1;_[0]/=S,_[1]/=S}_[2]=(_[2]+b*(g.wave[0]+g.wave[1]*M)/Math.sqrt(h.wear.topW))%(e*100);let E=S=>g.max*M*M/(M*M+g.half*S);h.flap[0]+=(E(h.wear.topW)-h.flap[0])*f,h.flap[1]+=(E(h.wear.legW)*.8-h.flap[1])*f,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function x(h,v,w,b,M,y){if(!M)return h;let f=v.v*(v.size||1),_=Math.sin(b),E=Math.cos(b),S=v.wf==null?f:v.wf,I=v.ws||0,U=Math.hypot(S,I),O=U*S,G=U*I,F=[-_*O+E*G,.1*O,-E*O-_*G],z=(v.acc||0)*5.4,k=v.al||0,W=[_*z+E*k,0,E*z-_*k],X=h.tm=(h.tm||Math.random()*9)+M,Q=U*U*.055*(Math.sin(X*31)+.6*Math.sin(X*47+1));if(F[1]+=Q,F[0]+=E*Q*.6,F[2]-=_*Q*.6,m(h.hair,w.hea,F,W,M),d(h.hair,_,E),m(h.cloth,w.pel,F,W,M),A(h,F,U,M),y===0)return h;let Z=v.tired||0,P=v.slope||0,R=n(v.load||0,0,4)/3.4,N=v.on&&f>.5?1:0;return r.forEach((H,j)=>{let q=v.f[H],$=q.g&&N,D=q.s||0,at=q.u||0,et=h.act[H],V=h.sh[H],rt=(Tt,bt,wt)=>s((wt-Tt)/(bt-Tt)),J=1+.3*Math.max(0,v.acc),it=N?$?[R*(1.05-rt(.4,.95,D))*J+Math.max(0,-P)*2.5,.6*(1-rt(.1,.6,D)),R*(.35+.75*rt(.15,.55,D))*J+Math.max(0,P)*2.5]:[.3*rt(.6,.85,at)+.2*(1-rt(.1,.4,at)),.85*rt(.6,.85,at),.35*rt(.8,1,at)]:[v.set*.6,v.set*.3,v.set*.6];for(let Tt=0;Tt<3;Tt++){let bt=n(it[Tt],0,1.15);et[Tt]+=(bt-et[Tt])*(1-Math.exp(-M/(bt>et[Tt]?.022:.05)))}if($&&!h.was[H]){let Tt=a.shake[2]*n(f/6.5,0,1.2)*(1+Z*.25-P*2);V[1]-=Tt,V[3]-=Tt*.8}h.was[H]=$;let dt=Math.max(1,Math.ceil(M/.004)),vt=M/dt;for(let Tt=0;Tt<dt;Tt++)for(let bt of[0,2]){let wt=bt?et[2]:Math.max(et[0],et[1]),tt=e*(a.shake[0]+4*wt);V[bt+1]+=(-tt*tt*V[bt]-2*(a.shake[1]+.2*wt)*tt*V[bt+1])*vt,V[bt]+=V[bt+1]*vt}let ft=y??1;for(let Tt=0;Tt<3;Tt++){let bt=h.mu[j*4+Tt],wt=V[Tt===2?2:0]*ft;bt[0]=a.bulge[Tt]*et[Tt]*ft,bt[1]=_*wt*-.35,bt[2]=wt,bt[3]=E*wt*-.35}}),h}i.LightWeight={create:l,body:p,soft:x,P:a,F:g},typeof ll<"u"&&ll.exports&&(ll.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var kf=Sn((dw,cl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,c=.098,l=.052,o=(n+s)*.999,p=.62,m=(_,E,S)=>Math.max(E,Math.min(S,_)),u=(_,E,S)=>_+(E-_)*S,d=_=>(_=m(_,0,1),_*_*(3-2*_)),g=_=>(_%1+1)%1;function A(_,E){let S=0;for(;S<_.length-2&&_[S+1][0]<=E;)S++;let I=_[S],U=_[S+1],O=_[S-1]||[2*I[0]-U[0],I[1]],G=_[S+2]||[2*U[0]-I[0],U[1]],F=U[0]-I[0],z=m((E-I[0])/F,0,1),k=(U[1]-O[1])/(U[0]-O[0])*F,W=(G[1]-I[1])/(G[0]-I[0])*F,X=z*z,Q=X*z;return(2*Q-3*X+1)*I[1]+(Q-2*X+z)*k+(-2*Q+3*X)*U[1]+(Q-X)*W}let x={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=_=>.36+.24*_,v=(_,E)=>({ph:.1,k:0,v:0,SL:.6,size:E||1,st:Object.assign({},x,_),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function w(_,E,S,I){E=Math.max(0,E)/_.size,_.v=E,_.k+=((E>.12?1:0)-_.k)*(1-Math.exp(-S/.22)),_.slope+=((I||0)-_.slope)*(1-Math.exp(-S/.3)),_.SL=h(E)*_.st.len*(1-.5*Math.abs(_.slope));let U=_.ph;_.ph+=E*S/(2*_.SL),_.hit="";for(let[O,G]of[["right",0],["left",.5]])g(_.ph+G)<g(U+G)&&(_.hit=O)}let b=_=>_<.09?-17*(1-d(_/.09)):_<.36?0:52*Math.pow(d((_-.36)/.36),1.15);function M(_,E){let S=E*t;return S<0?[_-l+l*Math.cos(S)+a*Math.sin(S),a*Math.cos(S)-l*Math.sin(S)]:[_+c-c*Math.cos(S)+a*Math.sin(S),c*Math.sin(S)+a*Math.cos(S)]}function y(_,E,S,I){let U=_-S,O=I-E,G=Math.hypot(U,O);return G=m(G,.3,o),{th:(Math.atan2(U,O)+Math.acos(m((n*n+G*G-s*s)/(2*n*G),-1,1)))/t,kn:180-Math.acos(m((n*n+s*s-G*G)/(2*n*s),-1,1))/t}}function f(_,E){let S=_.st,I=_.k,U=g(_.ph),O=2*_.SL,G=_.slope,F=Math.cos(e*U),z=E||0,k=u(.862,.853+.021*S.bounce*Math.cos(e*2*(U-.31))-Math.max(0,G)*.05,I),W=.085*S.twist*I*Math.cos(e*(U-.98)),X=-W*.9,Q=S.sp+2.2*I+G*40,Z=Q*.6-1.2*z,P=-.017*I*Math.sin(e*(U+0)),R=.05*I*Math.sin(e*(U-.04)),N={w:-1,hy:0,ph:U,amp:1,roll:0,pt:W,tw:X,pdrop:-R,px:0},H=(D,at)=>[D,-Math.cos(at),Math.sin(at)],j=k-.03,q=.5*p*O*.98;_.load=1;for(let[D,at,et]of[["R",-1,0],["L",1,.5]]){let V=g(U+et),rt=-Math.sin(W)*r*at-.03*Math.sin(Q*t),J=_.f[D],it,dt,vt,ft=L=>{let ct=b(L),Et=M(q-L*O-.035,ct),Bt=G*Et[0];return Object.assign(y(Et[0],Et[1]+Bt,rt,j),{b:ct})};if(J.g=V<p,V<p){let L=ft(V);it=L.th,dt=L.kn,vt=L.b,J.s=V/p}else{let L=(V-p)/(1-p),ct=ft(p),Et=ft(p-.03),Bt=ft(0),xt=M(q-.035,-17),se=(ct.kn-Et.kn)/.03*(1-p),Ht=(ct.th-Et.th)/.03*(1-p),Ot=Math.max(60,ct.kn+14)+Math.max(0,G)*90;dt=A([[-.12,ct.kn-se*.12],[0,ct.kn],[.32,Ot],[.55,Ot*.78],[.8,u(Ot,Bt.kn,.72)],[1,Bt.kn],[1.1,Bt.kn+2]],L),it=A([[-.12,ct.th-Ht*.12],[0,ct.th],[.32,u(ct.th,Bt.th+6,.62)],[.62,Bt.th+6+Math.max(0,G)*60],[.85,Bt.th+3],[1,Bt.th],[1.1,Bt.th-2]],L),vt=u(u(ct.b,4,d(L/.5)),-17,d((L-.45)/.5)),J.s=1,J.u=L}let Tt=y(-.02+at*.012,a,rt,j);it=u(Tt.th,it,I),dt=u(Tt.kn,dt,I),vt=u(0,vt,I);let bt=vt*t-Math.atan(G)*(V<p?1:.5);N["t"+D]=H(at*u(.03,-.045,I)-P*.4,it*t),N["s"+D]=H(at*-.012*I-P*.4,(it-dt)*t),N["d"+D]=[Math.sin(at*.09)*Math.cos(bt),-Math.sin(bt),Math.cos(bt)];{let L=V<p?1-d((vt-2)/-6):1-d((V-p)/.12),ct=N["d"+D];N["e"+D]=[u(ct[0],at*.09,L),u(ct[1],G,L),u(ct[2],1,L)]}N["p"+D]=0,N["y"+D]=at*.09;let wt=Math.cos(e*(V-.52)),tt=(wt>0?17:21)*wt*S.arm*I-3,At=14+S.elbow+(wt>0?17:5)*wt*I*S.arm+3;N["a"+D]=[at*(.15+S.out),-Math.cos(tt*t),Math.sin(tt*t)],N["f"+D]=[at*-.02,-Math.cos((tt+At)*t),Math.sin((tt+At)*t)],N["g"+D]=.01*wt*I}N.br=z*.35,N.lo=-k,N.sp=[P,Math.cos(Q*t),Math.sin(Q*t)],N.ch=[-P*.9,Math.cos(Z*t),Math.sin(Z*t)];let $=S.hd+1.2*I*Math.cos(e*2*(U-.1));return N.hd=[P*.3,Math.cos($*t),Math.sin($*t)],N}i.LightGait={create:v,step:w,pose:f,stepLen:h,SD:p},typeof cl<"u"&&cl.exports&&(cl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var kr=Sn((Mw,pl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof pl<"u"&&pl.exports,s=n?il():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(F,z){let k=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(F,z)}finally{Object.assign(s.L,k)}}let c=(F,z,k)=>Math.max(z,Math.min(k,F)),l=(F,z,k)=>F+(z-F)*k,o=F=>(F=c(F,0,1),F*F*(3-2*F)),p=F=>(F%1+1)%1,m=(F,z)=>1-Math.exp(-F/z);function u(F,z,k,W,X){let Q=2/W,Z=Q*X,P=1/(1+Z+.48*Z*Z+.235*Z*Z*Z),R="~"+z,N=F[z]-k,H=((F[R]||0)+Q*N)*X;F[R]=((F[R]||0)-Q*H)*P,F[z]=k+(N+H)*P}let d=(F,z,k)=>F.map((W,X)=>W+z[X]*(k??1)),g=(F,z)=>F.map((k,W)=>k-z[W]),A=(F,z)=>F[0]*z[0]+F[1]*z[1]+F[2]*z[2],x=F=>Math.hypot(F[0],F[1],F[2]),h=F=>{let z=x(F)||1;return F.map(k=>k/z)},v=(F,z)=>[F[1]*z[2]-F[2]*z[1],F[2]*z[0]-F[0]*z[2],F[0]*z[1]-F[1]*z[0]],w=(F,z,k)=>F.map((W,X)=>W+(z[X]-W)*k);function b(F,z){z=p(z);let k=F.length,W=k-1;for(let J=0;J<k;J++)F[J][0]<=z&&(W=J);z<F[0][0]&&(W=k-1);let X=J=>{let it=Math.floor(J/k),dt=F[(J%k+k)%k];return[dt,dt[0]+it]},[Q,Z]=X(W),[P,R]=X(W+1),[N,H]=X(W-1),[j,q]=X(W+2),$=z<Z?z+1:z,D=R-Z,at=($-Z)/D,et=at*at,V=et*at,rt=[];for(let J=1;J<Q.length;J++){let it=(Q[J]-N[J])/(Z-H),dt=(P[J]-Q[J])/D,vt=(j[J]-P[J])/(q-R),ft=(wt,tt,At,L)=>wt*tt<=0?0:(At+L)*3/((2*L+At)/wt+(L+2*At)/tt),Tt=ft(it,dt,Z-H,D)*D,bt=ft(dt,vt,D,q-R)*D;rt.push((2*V-3*et+1)*Q[J]+(V-2*et+at)*Tt+(-2*V+3*et)*P[J]+(V-et)*bt)}return rt}function M(F,z,k,W,X){let Q=g(z,F),Z=h(Q),P=c(x(Q),Math.abs(k-W)+.02,(k+W)*.9995),R=(k*k+P*P-W*W)/(2*k*P),N=Math.sqrt(Math.max(0,1-R*R)),H=h(g(X,Z.map(D=>D*A(X,Z)))),j=d(Z.map(D=>D*R),H,N),q=j.map(D=>D*k),$=Z.map(D=>D*P);return[j,h(g($,q))]}let y=(F,z,k)=>{let W=[Math.cos(z),k||0,-Math.sin(z)];return h(g(W,F.map(X=>X*A(F,W))))};function f(F,z,k){let W=h(F.sp),X=h(F.ch),Q=y(X,F.tw||0,-(F.pdrop||0)*.5),Z=v(Q,X),P=Math.max(0,k[1]+.25);return d(d(d(d(W.map(R=>R*r.lo),X,r.up),Q,(r.sh-P*.022)*z),X,-.034+P*.05+(F.br||0)*.02),Z,F[z>0?"gL":"gR"]||0)}function _(F,z){let k=h([Math.cos(F.pt||0),F.pdrop||0,-Math.sin(F.pt||0)]);return d(k.map(W=>W*r.hip*z),h(F.sp),-.03)}function E(F,z,k,W){let X=h(g(k,[z*.15,.35,0])),Q=X;for(let Z=0;Z<4;Z++)[X,Q]=M(f(F,z,X),k,r.ua,r.fa,W);return[X,Q]}function S(F,z,k){if(k<=0)return F;if(k>=1)return z;let W=Object.assign({},F);for(let X in z){let Q=F[X],Z=z[X];W[X]=Array.isArray(Z)?Array.isArray(Q)?h(w(Q,Z,k)):Z:typeof Z=="number"?l(typeof Q=="number"?Q:Z,Z,k):Z}return W}let I=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,U=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function O(F){let z=F.size||1,k=F.off||[0,0,0],W=F.tip||0,X=F.bank||0,Q=Math.atan(F.slope||0),Z=F.yaw||0,P=F.at||[0,0,0],R=Math.cos(W),N=Math.sin(W),H=Math.cos(X),j=Math.sin(X),q=Math.cos(Q),$=Math.sin(Q),D=Math.cos(Z),at=Math.sin(Z),et=V=>{let[rt,J,it]=V;return[J,it]=[J*R-it*N,J*N+it*R],[rt,J]=[rt*H+J*j,J*H-rt*j],[J,it]=[J*q+it*$,it*q-J*$],[rt*D+it*at,J,it*D-rt*at]};return{dir:et,pt:V=>d(et([(V[0]+k[0])*z,(V[1]+k[1])*z,(V[2]+k[2])*z]),P)}}function G(F,z){let k=a({q:F,yaw:0,lo:0,bank:0},[0,0,0]),W={};for(let X in k)W[X]=U.test(X)?z.pt(k[X]):I.test(X)?z.dir(k[X]):k[X];return W}i.TriCore={D:t,TAU:e,L:r,clamp:c,mix:l,ss:o,cyc:p,ease:m,soft:u,add:d,sub:g,dot:A,len:x,norm:h,cross:v,lerp:w,loop:b,reach:M,arm:E,hip:_,shoulder:f,blend:S,frame:O,place:G,joints:a},n&&(pl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var qf=Sn((bw,ml)=>{(function(i){"use strict";let t=typeof ml<"u"&&ml.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},c=51.5,l=159,o=(M,y)=>{let f=n[y],_=M.frame*M.frame,E=r[y]?M.muU:M.muL,S=Math.max(.25,M.fat*(1+M.low*s[y]));return[f[0]*_,f[1]*E,f[2]*S,f[3]*(.75+.25*_)]},p=M=>M.reduce((y,f)=>y+f,0),m=M=>M[0]*e.bone+M[1]*e.mus+M[2]*e.fat+M[3]*e.org,u=M=>{M=Object.assign({},a,M);let y={};for(let f in n)y[f]=Math.sqrt(p(o(M,f))/p(n[f]))*(f==="hi"&&M.pel||1);return y},d={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},g={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},A={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},x=[.4151,.5754,.4559,.3612,.4416];function h(M){M=Object.assign({H:l,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,M);let y=M.H/l,f={nk:1,tor:M.tor,arm:M.arm,leg:M.leg,shin:M.leg*M.shin},_={},E=[0,0,0,0],S=0,I=0,U=g[M.sex],O=A[M.sex]||x;for(let N in d){let[H,j,q]=d[N],$=U?U[N]:H,D=j?j.split(" "):null,at=D?D.map(it=>o(M,it)):[[.15,.25,.12,.48]],et=D?D.map(it=>n[it]):at,V=p(et.map(m)),rt=(N==="head"?Math.pow(y,1.05):y*y*y)*f[q]*(N==="trunk"?.6+.4*M.sh:1),J=c*$/100*rt*p(at.map(m))/V;_[N]=J,S+=J,[e.bone,e.mus,e.fat,e.org].forEach((it,dt)=>{let vt=c*$/100*rt*p(at.map(ft=>ft[dt]))*it/V;E[dt]+=vt,dt===1&&(N==="thigh"||N==="shank")&&(I+=vt)})}let G=.353*M.leg,F=.415*M.leg*M.shin,z=.101,k=.47*M.tor,W=M.H/100/(1.59+(G+F-.768)+(k-.47)),X=(z+F+G)*W,Q=X+k*W,Z={head:Q+.17*W,trunk:Q-O[0]*(k+.03)*W,upperArm:Q-(.05+O[1]*.22*M.arm)*W,foreArm:Q-(.05+.22*M.arm+O[2]*.215*M.arm)*W,hand:Q-(.05+.435*M.arm+.05)*W,thigh:X-O[3]*G*W,shank:(z+F*(1-O[4]))*W,foot:.04},P=0;for(let N in _)P+=_[N]*Z[N];let R=I/(.55*y);return{mass:S,height:M.H/100,bmi:S/Math.pow(M.H/100,2),com:P/S,leg:X,radius:.19*y*M.sh,fat:E[2]/S,muscle:E[1]/S,power:R/S,parts:_,tissue:{bone:E[0],muscle:E[1],fat:E[2],other:E[3]}}}let v=h({}).power,w=M=>{let y=h(M);return y.power/=v,y},b={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:w,MADE:b,DEN:e},t&&(ml.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var Qf=Sn((ww,gl)=>{(function(i){"use strict";let t=typeof gl<"u"&&gl.exports,e=t?kr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,c=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],l=c.length,o=.37,p={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,u=(w,b)=>w<b?w/b*o:o+(w-b)/(1-b)*(1-o),d=(w,b,M)=>r(p[w],u(s(b),M))[0]/m,g=()=>({act:{L:new Float32Array(l),R:new Float32Array(l)},a0:{L:0,R:0}});function A(w,b,M,y){y=y||{};let f=b.v*(b.size||1),_=b.on&&f>.5?a((f-.5)/1.8):0,E=n(.62+.13*f,.6,1.5)*.92,S=n((y.acc||0)/4,-1,1),I=y.slope||0;for(let[U,O]of[["R",0],["L",.5]]){let G=s(b.ph+O),F=b.sd||.3,z=G>.8||G<.2?E:.55+.45*E,k=w.act[U],W=R=>d(R,G,F)*z,X=Math.cos(e.TAU*(G-.29)),Q=-Math.sin(e.TAU*(G-.29)),Z=G<F?Math.sin(Math.PI*G/F):0,P=[W("glut")*(1+.4*Math.max(0,S)+2.5*Math.max(0,I)),W("quad")*(1+.35*Math.max(0,-S)+1.5*Math.abs(I)),W("ham")*(1+.3*Math.max(0,S)),W("calf")*(1+.35*Math.max(0,S)+1.8*Math.max(0,I)),W("shin"),W("psoas")*(1+.3*Math.max(0,S)),.12+.38*E*Math.max(0,Q-.3*X),.12+.45*E*Math.max(0,-Q+.3*X),.28+.18*E*Math.max(0,X),.1+.25*E*Math.max(0,-Q),.18+.4*E*Z,.15+.35*E*Math.max(0,Math.sin(e.TAU*G))];for(let R=0;R<l;R++){let N=n(P[R],0,1)*_+.04*(1-_);k[R]+=(N-k[R])*(1-Math.exp(-M/(N>k[R]?.02:.045)))}}return w}let x=(w,b)=>{for(let M of["L","R"])for(let y=0;y<l;y++)w.act[M][y]+=(.04-w.act[M][y])*(1-Math.exp(-b/.15))},h=(w,b,M)=>{let y=n(1-Math.abs(w-b)/M,0,1);return y*y*(3-2*y)};function v(w,b,M,y,f,_){let E=Math.abs(w),S=a(y*1.1+.4),I=a(-y*1.1+.4);if(/UpperLeg$/.test(_)&&b<.8){let U=(.868-b)/.353,O=h(U,.55,.52);return S>I?[1,O*S]:[2,O*I]}if(/LowerLeg$/.test(_)){let U=(.515-b)/.415;return I>S*.9?[3,h(U,.3,.42)*I]:[4,h(U,.36,.4)*S]}if(/^hips$|UpperLeg$/.test(_))return y<0?[0,h(b,.865,.11)*I]:[5,h(b,.86,.09)*S*(E>.03?1:.3)];if(/UpperArm$/.test(_)){let U=(E-.109)/.22;return U<.32?[y>0?6:7,h(U,.1,.34)]:f>-.1&&y>-.3?[8,h(U,.62,.38)]:[9,h(U,.58,.42)]}return/Shoulder$/.test(_)?[y>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(_)?y<-.25?[10,h(b,1.12,.2)*I*(E<.11?1:.5)]:E>.055?[11,h(b,1.05,.12)]:[11,.35*h(b,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:c,N:l,EMG:p,at:d,create:g,step:A,rest:x,where:v},t&&(gl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var od=Sn((kw,bl)=>{(function(i){"use strict";let t=typeof bl<"u"&&bl.exports,e=t?kr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:c,ss:l,cyc:o,ease:p,soft:m,add:u,sub:d,norm:g,lerp:A,reach:x,arm:h}=e,v={cad:1,sway:1,heel:0,knee:0,head:0},w=.145,b=78*n,M=.012,y=.105,f=.336,_=.268,E=.405,S=.575,I=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([V,rt])=>V/rt),U=V=>V,O=(V,rt)=>15+18*Math.cos(s*(V-.75))+(rt?rt.heel:0),G=(V,rt)=>[0,w*Math.cos(s*V),w*Math.sin(s*V)].map((J,it)=>J+rt[it]),F=(V,rt,J)=>{let it=rt*n,dt=[Math.sin(J)*Math.cos(it),-Math.sin(it),Math.cos(J)*Math.cos(it)],vt=[0,-Math.cos(it),-Math.sin(it)];return[u(u(V,dt,-.098),vt,-(r.ank+M)),dt]},z=(V,rt)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(V[1]-rt[1],V[2]-rt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,k={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},W=(V,rt)=>{let J=it=>[0,Math.cos(it*n),Math.sin(it*n)];V.sp=J(rt[0]),V.ch=J(rt[1]),V.hd=J(rt[2])},X=(()=>{let V={pt:0,tw:0,pdrop:0};W(V,k.lo);let rt=e.hip(V,1),J=.5,it=1,dt=Tt=>{let bt=180;for(let wt=0;wt<60;wt++)bt=Math.min(bt,z([0,Tt*Math.sin(b)+rt[1],-Tt*Math.cos(b)+rt[2]],F(G(wt/60,[0,0,0]),O(wt/60),0)[0]));return bt};for(let Tt=0;Tt<40;Tt++){let bt=(J+it)/2;dt(bt)>37?J=bt:it=bt}let vt=[0,J*Math.sin(b),-J*Math.cos(b)],ft=Object.assign({},V);return W(ft,k.aero),{pel:vt,lo:u(vt,e.shoulder(V,1,[0,-.6,.8])),aero:u(vt,e.shoulder(ft,1,[0,-.9,.3]))}})();function Q(V,rt,J,it){let dt=(J+it)/(r.ua+r.fa),vt=.422*dt,ft=-.3*dt,Tt=[.17,V[1]+ft,V[2]+Math.sqrt(vt*vt-ft*ft-.03*.03)],bt=u(rt,[-.03,-J*Math.cos(20*n),J*Math.sin(20*n)]);return{hood:Tt,pad:bt,bar:u(bt,[-.03,.035,it*.98])}}let Z=Object.assign({crank:w,seat:u(X.pel,[0,-.098,-.015]),foot:y,wheel:f,bb:_},Q(X.lo,X.aero,r.ua,r.fa)),P=(V,rt,J,it,dt)=>{V.G=Object.assign({},Z,Q(rt,J,it,dt))},R=(V,rt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},v,V),up:0,hover:0,stop:1,on:0,G:Z,size:rt||1});function N(V,rt,J){let it=Math.max(0,rt.v||0),dt=(At,L,ct)=>m(V,At,L,ct*1.6,J);V.v=it,V.w+=it*J/f,V.gt-=J;let vt=At=>it/(s*f*I[At])*60,ft=78*V.st.cad*(rt.stand>.5?.82:1),Tt=96*V.st.cad;V.gt<=0&&(vt(V.g)>Tt&&V.g<I.length-1?(V.g++,V.gt=.45):vt(V.g)<ft&&V.g>0&&(V.g--,V.gt=.45));let bt=it<.35;dt("stop",bt?1:0,.22);let wt=rt.coast||rt.air||bt,tt=wt?0:vt(V.g)/60;if(wt){let At=bt?0:.25,L=bt?1:.5,ct=o((At-V.ph)/L)*L;V.cad=Math.min(V.cad+J*2,ct<.004?0:Math.max(.12,Math.min(1.6,ct*5))),V.ph+=Math.min(ct,V.cad*J),ct<.004&&(V.cad=0)}else dt("cad",tt,.12),V.ph+=V.cad*J;dt("lean",a(rt.lean||0,0,1),.3),dt("hover",rt.air?1:0,.1),dt("up",a(Math.max(rt.stand||0,rt.air?.55:0),0,1),.22),dt("on",wt?0:1,.2)}let H=V=>.07*V.st.sway*l(V.up)*V.on*Math.sin(s*V.ph)+.07*l(V.stop),j=V=>_/V.size;function q(V){let rt=H(V),J=Math.cos(rt),it=Math.sin(rt),dt=j(V);return vt=>{let ft=vt[0],Tt=vt[1]+dt;return[ft*J+Tt*it,Tt*J-ft*it,vt[2]]}}function $(V){let rt=V.G,J=l(V.up),it=l(V.lean)*(1-J),dt=l(V.stop),vt=l(V.hover),ft={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(V.w*.05),pt:0,tw:0,gL:0,gR:0},Tt=V.ph,bt=Math.sin(s*Tt),wt=V.on,tt=V.st,At=Ot=>c(c(c(k.lo[Ot],k.aero[Ot],it),k.up[Ot],J),[16,24,4][Ot],dt)+(Ot===2?tt.head:0)+(Ot<2?6*vt:0);W(ft,[At(0)+J*wt*2*Math.cos(s*2*Tt),At(1),At(2)]),ft.pt=.035*wt*(1+J)*Math.cos(s*Tt),ft.tw=-.03*wt*(1+1.6*J)*Math.cos(s*Tt),ft.pdrop=.03*wt*bt*(1+J);let L=j(V),ct=u(X.pel,[0,L,0]),Et=[0,L+X.pel[1]+.02+.022*Math.cos(s*2*(Tt-.14))*wt-.05*vt,c(-.06,-.12,vt)],Bt=[.03,.845,.03],xt=A(A(ct,Et,J),Bt,dt);xt[0]+=-.028*J*wt*bt,V.pel=xt;let se=q(V),Ht=Ot=>d(se(Ot),xt);for(let[Ot,B,T]of[["R",-1,0],["L",1,.5]]){let nt=o(Tt+T),_t=B*.06,gt=c(O(nt,tt),14,1-wt)+7*J*wt+vt*4,Ct=Ht(u(G(nt,[0,0,0]),[B*y,0,0])),[Mt,ht]=F(Ct,gt,_t);if(B>0&&dt>0){let[St,Rt]=F([.2-xt[0],M*0-xt[1],.1-xt[2]],2,.16);Mt=A(Mt,St,dt),Mt[1]+=.1*Math.sin(Math.PI*dt),ht=g(A(ht,Rt,dt))}let[mt,Lt]=x(e.hip(ft,B),Mt,r.thigh,r.shin,[B*(.05+tt.knee)+B*.03*J,.35,1]);ft["t"+Ot]=mt,ft["s"+Ot]=Lt,ft["d"+Ot]=ht,ft["e"+Ot]=ht,ft["p"+Ot]=0,ft["y"+Ot]=_t;let Ut=A(rt.hood,rt.bar,it);Ut[1]+=.05*Math.sin(Math.PI*it),V.hand=Ut;let Y=Ht([B*Ut[0],Ut[1],Ut[2]]),pt=A([B*.75,-1,-.3],[B*.35,-1,.1],it);[ft["a"+Ot],ft["f"+Ot]]=h(ft,B,Y,pt)}return ft.lo=-xt[1],ft}let D=(V,rt,J)=>e.frame({size:rt.unit?1:V.size,off:J,bank:rt.bank,slope:rt.slope,yaw:rt.yaw,at:rt.at}),at=(V,rt,J)=>e.place(rt,D(V,J,V.pel||u(X.pel,[0,j(V),0])));function et(V,rt){let J=V.G,it=q(V),dt=D(V,rt),vt=V.size,ft=(L,ct,Et)=>dt.pt(it([L,ct,Et])),Tt=f/vt,bt=Tt-_/vt,wt={size:vt,radius:f,spin:V.w},tt=J.hood[2]-.115,At=J.hood[1]-.045;wt.bb=ft(0,0,0),wt.rear=ft(0,bt,-E),wt.front=ft(0,bt,Math.max(S,(f+.27)/vt)),wt.seat=ft(0,J.seat[1],J.seat[2]),wt.nose=ft(0,J.seat[1]-.005,J.seat[2]+.16),wt.tail=ft(0,J.seat[1]+.012,J.seat[2]-.1),wt.tailL=ft(.068,J.seat[1]+.01,J.seat[2]-.085),wt.tailR=ft(-.068,J.seat[1]+.01,J.seat[2]-.085),wt.seatTop=ft(0,J.seat[1]*.8,J.seat[2]*.8),wt.headTop=ft(0,At-.05,tt-.075),wt.headLow=ft(0,At-.17,tt-.035),wt.stem=ft(0,At,tt);for(let[L,ct]of[["L",1],["R",-1]]){let Et=V.hand||J.hood;wt["wrist"+L]=ft(ct*Et[0],Et[1],Et[2]),wt["bar"+L]=ft(ct*J.hood[0],At,tt),wt["hood"+L]=ft(ct*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),wt["lever"+L]=ft(ct*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),wt["drop1"+L]=ft(ct*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),wt["drop2"+L]=ft(ct*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),wt["pad"+L]=ft(ct*J.pad[0],J.pad[1]-.035,J.pad[2]),wt["aero"+L]=ft(ct*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),wt["tip"+L]=ft(ct*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Bt=V.ph+(ct>0?.5:0),xt=G(Bt,[0,0,0]);wt["arm"+L]=ft(ct*.055,xt[1],xt[2]),wt["ped"+L]=ft(ct*y,xt[1],xt[2]),wt["pedal"+L]=ft(ct*(y+.045),xt[1],xt[2]),wt["bb"+L]=ft(ct*.055,0,0)}return wt.dir=L=>dt.dir(((ct,Et,Bt)=>[L[0]*Et+L[1]*Bt,L[1]*Et-L[0]*Bt,L[2]])(0,Math.cos(H(V)),Math.sin(H(V)))),wt}i.TriBike={create:R,step:N,pose:$,body:at,parts:et,GEOM:Z,tune:P,TRUNK:k,STYLE:v,GEAR:I,pitch:O,bend:z,tilt:H},t&&(bl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var ld=Sn((zw,wl)=>{(function(i){"use strict";let t=typeof wl<"u"&&wl.exports,e=t?kr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:c,ss:l,cyc:o,ease:p,soft:m,add:u,norm:d,loop:g,arm:A,blend:x}=e,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},v=.13,w=P=>P<1.3?c(.4,.61,a((P-.7)/.6,0,1)):.61+(P-1.3)*.596,b=(P,R)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:R||1,st:Object.assign({},h,P)}),M=P=>{P.one||(P.one=1)};function y(P,R,N){let H=Math.max(0,R.v||0)/P.size,j=P.ph;m(P,"v",H,.6,N),m(P,"un",a(R.under||0,0,1),.6,N),m(P,"sp",P.v>.25||R.push>.05||P.one?1:0,.75,N),P.hit="",m(P,"push",R.push==null?a(P.v/1.3,0,1):a(R.push,0,1),.45,N),P.ph+=w(P.v)*P.st.rate*N,P.fp+=N*.55,Math.floor(P.ph)!==Math.floor(j)&&(P.hit="left",P.n++),Math.floor(P.ph+.5)!==Math.floor(j+.5)&&(P.hit="right",P.n++);let q=P.push>.08||P.one,$=P.up;if((q||o(P.up)>.22)&&(P.up+=N*c(.42,.72,P.push)),Math.floor(P.up)!==Math.floor($)&&(P.one=0,q||(P.up=Math.floor(P.up))),P.kp+=P.un<.5?(P.ph-j)*3:N*c(1.1,2.1,P.push),P.un<.5){let D=P.ph*3-P.kp;P.kp+=(D-Math.round(D))*p(N,.4)}}let f=(r.ua+r.fa)/.475,_=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],E=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],S=[.785,1],I=.875,U=(P,R)=>P<R?P/R*.43:.43+(P-R)/(1-R)*.57,O=(P,R)=>P<.43?P/.43*R:R+(P-.43)/.57*(1-R),G=P=>a(.43-a((P.v-1.3)/.52,0,1)*.13+P.st.glide,.25,.55);function F(P,R,N,H,j,q){for(let[$,D,at]of[["L",1,0],["R",-1,.5]]){let et=s*(R+at),V=(q||0)+N*Math.sin(et),rt=Math.pow(.5+.5*Math.cos(et+.35),1.4),J=4+H*rt,it=V-J,dt=24+11*Math.cos(et),vt=j*.6,ft=(Tt,bt)=>[D*Tt+Math.sin(vt)*Math.sin(bt*n),-Math.cos(bt*n),Math.cos(vt)*Math.sin(bt*n)];P["t"+$]=d(ft(-.045,V)),P["s"+$]=d(ft(-.03,it)),P["d"+$]=d(ft(-.1,it+dt)),P["e"+$]=d(ft(-.1,it+dt-6)),P["p"+$]=0,P["y"+$]=0}}let z=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function k(P,R){let N=P.st,H=z(),j=G(P),q=O(I,j),$=a((P.v-.7)/1.1,0,1),D=o(P.ph),at=0,et=Math.floor(P.ph);if(N.breath)for(let[vt,ft]of[[1,0],[-1,.5]]){let Tt=P.ph+ft,bt=Math.floor(Tt-q+.5),wt=bt*2+(vt<0?-1:0),tt=N.breath===2?vt===N.side:(wt%N.breath+N.breath)%N.breath===0,At=Tt-bt-q+.085;tt&&(at+=vt*(1-l((Math.abs(At)-.055)/.135)))}P.br=Math.abs(at);let V=(52+9*Math.abs(at))*N.roll,rt=Math.cos(s*(D-q));H.tw=V*n*rt,H.pt=25*n*N.roll*Math.cos(s*(D-q-.03)),H.hy=at*88*n,H.br=P.br*.6;let J=R.sight||0,it=-12-N.head-48*J,dt=-4-10*J;H.sp=[0,1,0],H.ch=[0,Math.cos(dt*n),Math.sin(dt*n)],H.hd=d([at*.03,Math.cos(it*n*(1-.6*P.br)),Math.sin(it*n*(1-.6*P.br))]);for(let[vt,ft,Tt]of[["L",1,0],["R",-1,.5]]){let bt=U(o(D+Tt),j),[wt,tt,At,L,ct,Et]=g(_,bt),Bt=e.shoulder(H,ft,[0,c(-.9,.7,l((tt+.45)/.9)),0]),xt=bt>.4&&bt<.7?1-Math.abs(bt-.55)/.15:0;H["g"+vt]=0,[H["a"+vt],H["f"+vt]]=A(H,ft,u(Bt,[ft*wt,tt,At].map(se=>se*f)),[ft*L*c(1,N.elbow,xt),ct,Et])}return F(H,P.kp+.12,c(6,10,$)*N.kick,c(17,30,$)*N.kick,H.pt,11),H}function W(P){let R=z(),N=o(P.up),H=Math.sin(s*(N-.42))*c(2,5,P.push),j=-6-16*l((N-.45)/.2)*(1-l((N-.8)/.18));R.sp=[0,Math.cos(H*.6*n),Math.sin(H*.6*n)],R.ch=[0,Math.cos(-H*n),Math.sin(-H*n)],R.hd=[0,Math.cos(j*n),Math.sin(j*n)],R.pt=.05*Math.sin(s*P.kp);for(let[q,$]of[["L",1],["R",-1]]){let[D,at,et,V,rt,J]=g(E,N),it=e.shoulder(R,$,[0,c(-.9,.9,l((at+.45)/.9)),0]);R["g"+q]=0,[R["a"+q],R["f"+q]]=A(R,$,u(it,[$*D,at,et].map(dt=>dt*f)),[$*V,rt,J])}return F(R,P.kp,c(7,14,P.push)*P.st.kick,c(22,46,P.push)*P.st.kick,0,1),R}function X(P){let R=z(),N=P.fp,H=Math.sin(s*N*.4);R.sp=[0,Math.cos(5*n),Math.sin(5*n)],R.ch=[.02*H,Math.cos(3*n),Math.sin(3*n)],R.hd=[0,1,-.03],R.br=.3*H,R.tw=.05*H;for(let[j,q,$]of[["L",1,0],["R",-1,.08]]){let D=s*(N+$),at=e.shoulder(R,q,[0,-.5,0]);R["g"+j]=0,[R["a"+j],R["f"+j]]=A(R,q,u(at,[q*(.19+.11*Math.sin(D)),-.2+.035*Math.cos(D),.27-.06*Math.sin(D)]),[q*.8,-.6,-.4])}for(let[j,q,$]of[["L",1,0],["R",-1,.5]]){let D=s*(N*.9+$),at=34+17*Math.sin(D),et=50+24*Math.cos(D-.3),V=(rt,J)=>d([q*rt,-Math.cos(J*n),Math.sin(J*n)]);R["t"+j]=V(.14,at),R["s"+j]=V(.02,at-et),R["d"+j]=V(.05,at-et+42+10*Math.sin(D)),R["e"+j]=R["d"+j],R["p"+j]=0,R["y"+j]=0}return R}function Q(P,R){R=R||{};let N=l(P.sp),H=l(P.un),j=null;if(N>0&&H<1&&(j=k(P,R)),N>0&&H>0){let q=W(P);j=j?x(j,q,H):q}if(N<1){let q=X(P);j=j?x(q,j,N):q}return j.lay=N,j}function Z(P,R,N){let H=R.lay==null?1:R.lay,j=l(P.un),q=c(82*n,c(6.5*n,0,j)+(N.pitch||0),H),$=N.at||[0,0,0],D=N.unit?1:P.size,at=.008*Math.sin(s*2*P.ph)*H*(1-j),et=(c(-.62,-v,H)+at)*D*(1-j)+.015*Math.sin(s*P.fp*.4)*(1-H);return e.place(R,e.frame({size:D,tip:Math.PI/2-q,yaw:N.yaw,bank:N.bank,at:[$[0],$[1]+et,$[2]]}))}i.TriSwim={create:b,step:y,pose:Q,body:Z,pull:M,rate:w,glide:G,crawl:k,STYLE:h,DEEP:v,REC:S,warp:U,unwarp:O},t&&(wl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var vu=0,mc=1,xu=2;var wr=1,yu=2,Os=3,Bi=0,Fe=1,Be=2,ts=0,ks=1,gc=2,vc=3,xc=4,io=5;var es=100,_u=101,Mu=102,bu=103,wu=104,so=200,ro=201,Au=202,Su=203,yc=204,_c=205,ao=206,oo=207,Tu=208,Eu=209,Cu=210,Ru=211,Lu=212,Iu=213,Pu=214,Sa=0,Ta=1,Ea=2,Ls=3,Ca=4,Ra=5,Is=6,La=7,Mc=0,Du=1,Fu=2,Zn=0,bc=1,wc=2,Ac=3,Sc=4,Tc=5,Ec=6,Cc=7;var Rc=300,gi=301,Ni=302,Ar=303,Sr=304,Ia=1e3,Qn=1001,Pa=1002,Ae=1003,lo=1004;var Lc=1005;var en=1006,Bu=1007;var vi=1008;var _n=1009,Ic=1010,Pc=1011,zs=1012,co=1013,On=1014,rn=1015,kn=1016,ho=1017,uo=1018,ns=1020,Dc=35902,Fc=35899,Bc=1021,Nc=1022,Mn=1023,Jn=1026,$n=1027,Uc=1028,fo=1029,Ui=1030,po=1031;var mo=1033,Tr=33776,Er=33777,Cr=33778,Rr=33779,go=35840,vo=35841,xo=35842,yo=35843,_o=36196,Mo=37492,bo=37496,wo=37488,Ao=37489,Lr=37490,So=37491,To=37808,Eo=37809,Co=37810,Ro=37811,Lo=37812,Io=37813,Po=37814,Do=37815,Fo=37816,Bo=37817,No=37818,Uo=37819,Oo=37820,ko=37821,zo=36492,Ho=36494,Go=36495,Vo=36283,Wo=36284,Ir=36285,Xo=36286;var rr=2300,Da=2301,wa=2302,cc=2303,hc=2400,uc=2401,fc=2402;var Nu=3200;var Oc=0,Uu=1,zn="",$e="srgb",ar="srgb-linear",or="linear",xe="srgb";var Aa=7680;var Ou=519,ku=512,zu=513,Hu=514,kc=515,Gu=516,Vu=517,zc=518,Hc=519,Wu=35044,Gc=35048;var Vc="300 es",Cn=2e3,lr=2001;function C0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var R0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R0.Float16Array=Float16Array);function L0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=cr("canvas");return i.style.display="block",i}var qh={},Ps=null;function Wc(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function Yu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Yu(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Yu(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jn(...i){let t=i.join(" ");t in qh||(qh[t]=!0,ee(...i))}function qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qu={[Sa]:Sa,[Ea]:Is,[Ca]:Ca,[Ls]:Ra,[Ta]:Ta,[Is]:Ea,[La]:La,[Ra]:Ls},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,Fa=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function I0(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function P0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function D0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jc=class Jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jc.prototype.isVector2=!0;var le=Jc,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let l=n[s+0],o=n[s+1],p=n[s+2],m=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],A=r[a+3];if(m!==A||l!==u||o!==d||p!==g){let x=l*u+o*d+p*g+m*A;x<0&&(u=-u,d=-d,g=-g,A=-A,x=-x);let h=1-c;if(x<.9995){let v=Math.acos(x),w=Math.sin(v);h=Math.sin(h*v)/w,c=Math.sin(c*v)/w,l=l*h+u*c,o=o*h+d*c,p=p*h+g*c,m=m*h+A*c}else{l=l*h+u*c,o=o*h+d*c,p=p*h+g*c,m=m*h+A*c;let v=1/Math.sqrt(l*l+o*o+p*p+m*m);l*=v,o*=v,p*=v,m*=v}}t[e]=l,t[e+1]=o,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let c=n[s],l=n[s+1],o=n[s+2],p=n[s+3],m=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=c*g+p*m+l*d-o*u,t[e+1]=l*g+p*u+o*m-c*d,t[e+2]=o*g+p*d+c*u-l*m,t[e+3]=p*g-c*m-l*u-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,l=Math.sin,o=c(n/2),p=c(s/2),m=c(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*p*m+o*d*g,this._y=o*d*m-u*p*g,this._z=o*p*g+u*d*m,this._w=o*p*m-u*d*g;break;case"YXZ":this._x=u*p*m+o*d*g,this._y=o*d*m-u*p*g,this._z=o*p*g-u*d*m,this._w=o*p*m+u*d*g;break;case"ZXY":this._x=u*p*m-o*d*g,this._y=o*d*m+u*p*g,this._z=o*p*g+u*d*m,this._w=o*p*m-u*d*g;break;case"ZYX":this._x=u*p*m-o*d*g,this._y=o*d*m+u*p*g,this._z=o*p*g-u*d*m,this._w=o*p*m+u*d*g;break;case"YZX":this._x=u*p*m+o*d*g,this._y=o*d*m+u*p*g,this._z=o*p*g-u*d*m,this._w=o*p*m-u*d*g;break;case"XZY":this._x=u*p*m-o*d*g,this._y=o*d*m-u*p*g,this._z=o*p*g+u*d*m,this._w=o*p*m+u*d*g;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],l=e[9],o=e[2],p=e[6],m=e[10],u=n+c+m;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(p-l)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>c&&n>m){let d=2*Math.sqrt(1+n-c-m);this._w=(p-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(c>m){let d=2*Math.sqrt(1+c-n-m);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+p)/d}else{let d=2*Math.sqrt(1+m-n-c);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(l+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,l=e._y,o=e._z,p=e._w;return this._x=n*p+a*c+s*o-r*l,this._y=s*p+a*l+r*c-n*o,this._z=r*p+a*o+n*l-s*c,this._w=a*p-n*c-s*l-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let l=1-e;if(c<.9995){let o=Math.acos(c),p=Math.sin(o);l=Math.sin(l*o)/p,e=Math.sin(e*o)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kc=class Kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,l=t.w,o=2*(a*s-c*n),p=2*(c*e-r*s),m=2*(r*n-a*e);return this.x=e+l*o+a*m-c*p,this.y=n+l*p+c*o-r*m,this.z=s+l*m+r*p-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,l=e.z;return this.x=s*l-r*c,this.y=r*a-n*l,this.z=n*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kc.prototype.isVector3=!0;var st=Kc,Gl=new st,Qh=new Ln,Zc=class Zc{constructor(t,e,n,s,r,a,c,l,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,l,o)}set(t,e,n,s,r,a,c,l,o){let p=this.elements;return p[0]=t,p[1]=s,p[2]=c,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=a,p[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],l=n[6],o=n[1],p=n[4],m=n[7],u=n[2],d=n[5],g=n[8],A=s[0],x=s[3],h=s[6],v=s[1],w=s[4],b=s[7],M=s[2],y=s[5],f=s[8];return r[0]=a*A+c*v+l*M,r[3]=a*x+c*w+l*y,r[6]=a*h+c*b+l*f,r[1]=o*A+p*v+m*M,r[4]=o*x+p*w+m*y,r[7]=o*h+p*b+m*f,r[2]=u*A+d*v+g*M,r[5]=u*x+d*w+g*y,r[8]=u*h+d*b+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],l=t[6],o=t[7],p=t[8];return e*a*p-e*c*o-n*r*p+n*c*l+s*r*o-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],l=t[6],o=t[7],p=t[8],m=p*a-c*o,u=c*l-p*r,d=o*r-a*l,g=e*m+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return t[0]=m*A,t[1]=(s*o-p*n)*A,t[2]=(c*n-s*a)*A,t[3]=u*A,t[4]=(p*e-s*l)*A,t[5]=(s*r-c*e)*A,t[6]=d*A,t[7]=(n*l-o*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){let l=Math.cos(r),o=Math.sin(r);return this.set(n*l,n*o,-n*(l*a+o*c)+a+t,-s*o,s*l,-s*(-o*a+l*c)+c+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;var ie=Zc,Vl=new ie,jh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:or,toXYZ:jh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:jh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var fe=F0();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=cr("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var N0=0,Xl=new st,Je=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=en,a=vi,c=Mn,l=_n,o=i.DEFAULT_ANISOTROPY,p=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Pr(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ia:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ia:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Rc;Je.DEFAULT_ANISOTROPY=1;var $c=class $c{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,o=l[0],p=l[4],m=l[8],u=l[1],d=l[5],g=l[9],A=l[2],x=l[6],h=l[10];if(Math.abs(p-u)<.01&&Math.abs(m-A)<.01&&Math.abs(g-x)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+A)<.1&&Math.abs(g+x)<.1&&Math.abs(o+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(o+1)/2,b=(d+1)/2,M=(h+1)/2,y=(p+u)/4,f=(m+A)/4,_=(g+x)/4;return w>b&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=f/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=f/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-g)*(x-g)+(m-A)*(m-A)+(u-p)*(u-p));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(m-A)/v,this.z=(u-p)/v,this.w=Math.acos((o+d+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$c.prototype.isVector4=!0;var Xt=$c,Na=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],l=c.images?c.images[0]:c.image;l.width=t,l.height=e,l.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var no=class no{constructor(t,e,n,s,r,a,c,l,o,p,m,u,d,g,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,l,o,p,m,u,d,g,A,x)}set(t,e,n,s,r,a,c,l,o,p,m,u,d,g,A,x){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=c,h[13]=l,h[2]=o,h[6]=p,h[10]=m,h[14]=u,h[3]=d,h[7]=g,h[11]=A,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new no().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),o=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*p,d=a*m,g=c*p,A=c*m;e[0]=l*p,e[4]=-l*m,e[8]=o,e[1]=d+g*o,e[5]=u-A*o,e[9]=-c*l,e[2]=A-u*o,e[6]=g+d*o,e[10]=a*l}else if(t.order==="YXZ"){let u=l*p,d=l*m,g=o*p,A=o*m;e[0]=u+A*c,e[4]=g*c-d,e[8]=a*o,e[1]=a*m,e[5]=a*p,e[9]=-c,e[2]=d*c-g,e[6]=A+u*c,e[10]=a*l}else if(t.order==="ZXY"){let u=l*p,d=l*m,g=o*p,A=o*m;e[0]=u-A*c,e[4]=-a*m,e[8]=g+d*c,e[1]=d+g*c,e[5]=a*p,e[9]=A-u*c,e[2]=-a*o,e[6]=c,e[10]=a*l}else if(t.order==="ZYX"){let u=a*p,d=a*m,g=c*p,A=c*m;e[0]=l*p,e[4]=g*o-d,e[8]=u*o+A,e[1]=l*m,e[5]=A*o+u,e[9]=d*o-g,e[2]=-o,e[6]=c*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*o,g=c*l,A=c*o;e[0]=l*p,e[4]=A-u*m,e[8]=g*m+d,e[1]=m,e[5]=a*p,e[9]=-c*p,e[2]=-o*p,e[6]=d*m+g,e[10]=u-A*m}else if(t.order==="XZY"){let u=a*l,d=a*o,g=c*l,A=c*o;e[0]=l*p,e[4]=-m,e[8]=o*p,e[1]=u*m+A,e[5]=a*p,e[9]=d*m-g,e[2]=g*m-d,e[6]=c*p,e[10]=A*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,O0)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Si.crossVectors(n,mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Si.crossVectors(n,mn)),Si.normalize(),Zr.crossVectors(mn,Si),s[0]=Si.x,s[4]=Zr.x,s[8]=mn.x,s[1]=Si.y,s[5]=Zr.y,s[9]=mn.y,s[2]=Si.z,s[6]=Zr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],l=n[8],o=n[12],p=n[1],m=n[5],u=n[9],d=n[13],g=n[2],A=n[6],x=n[10],h=n[14],v=n[3],w=n[7],b=n[11],M=n[15],y=s[0],f=s[4],_=s[8],E=s[12],S=s[1],I=s[5],U=s[9],O=s[13],G=s[2],F=s[6],z=s[10],k=s[14],W=s[3],X=s[7],Q=s[11],Z=s[15];return r[0]=a*y+c*S+l*G+o*W,r[4]=a*f+c*I+l*F+o*X,r[8]=a*_+c*U+l*z+o*Q,r[12]=a*E+c*O+l*k+o*Z,r[1]=p*y+m*S+u*G+d*W,r[5]=p*f+m*I+u*F+d*X,r[9]=p*_+m*U+u*z+d*Q,r[13]=p*E+m*O+u*k+d*Z,r[2]=g*y+A*S+x*G+h*W,r[6]=g*f+A*I+x*F+h*X,r[10]=g*_+A*U+x*z+h*Q,r[14]=g*E+A*O+x*k+h*Z,r[3]=v*y+w*S+b*G+M*W,r[7]=v*f+w*I+b*F+M*X,r[11]=v*_+w*U+b*z+M*Q,r[15]=v*E+w*O+b*k+M*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],l=t[9],o=t[13],p=t[2],m=t[6],u=t[10],d=t[14],g=t[3],A=t[7],x=t[11],h=t[15],v=l*d-o*u,w=c*d-o*m,b=c*u-l*m,M=a*d-o*p,y=a*u-l*p,f=a*m-c*p;return e*(A*v-x*w+h*b)-n*(g*v-x*M+h*y)+s*(g*w-A*M+h*f)-r*(g*b-A*y+x*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],c=t[9],l=t[2],o=t[6],p=t[10];return e*(a*p-c*o)-n*(r*p-c*l)+s*(r*o-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],l=t[6],o=t[7],p=t[8],m=t[9],u=t[10],d=t[11],g=t[12],A=t[13],x=t[14],h=t[15],v=e*c-n*a,w=e*l-s*a,b=e*o-r*a,M=n*l-s*c,y=n*o-r*c,f=s*o-r*l,_=p*A-m*g,E=p*x-u*g,S=p*h-d*g,I=m*x-u*A,U=m*h-d*A,O=u*h-d*x,G=v*O-w*U+b*I+M*S-y*E+f*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/G;return t[0]=(c*O-l*U+o*I)*F,t[1]=(s*U-n*O-r*I)*F,t[2]=(A*f-x*y+h*M)*F,t[3]=(u*y-m*f-d*M)*F,t[4]=(l*S-a*O-o*E)*F,t[5]=(e*O-s*S+r*E)*F,t[6]=(x*b-g*f-h*w)*F,t[7]=(p*f-u*b+d*w)*F,t[8]=(a*U-c*S+o*_)*F,t[9]=(n*S-e*U-r*_)*F,t[10]=(g*y-A*b+h*v)*F,t[11]=(m*b-p*y-d*v)*F,t[12]=(c*E-a*I-l*_)*F,t[13]=(e*I-n*E+s*_)*F,t[14]=(A*w-g*M-x*v)*F,t[15]=(p*M-m*w+u*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,l=t.z,o=r*a,p=r*c;return this.set(o*a+n,o*c-s*l,o*l+s*c,0,o*c+s*l,p*c+n,p*l-s*a,0,o*l-s*c,p*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,c=e._z,l=e._w,o=r+r,p=a+a,m=c+c,u=r*o,d=r*p,g=r*m,A=a*p,x=a*m,h=c*m,v=l*o,w=l*p,b=l*m,M=n.x,y=n.y,f=n.z;return s[0]=(1-(A+h))*M,s[1]=(d+b)*M,s[2]=(g-w)*M,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(u+h))*y,s[6]=(x+v)*y,s[7]=0,s[8]=(g+w)*f,s[9]=(x-v)*f,s[10]=(1-(u+A))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),c=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let o=1/a,p=1/c,m=1/l;return Dn.elements[0]*=o,Dn.elements[1]*=o,Dn.elements[2]*=o,Dn.elements[4]*=p,Dn.elements[5]*=p,Dn.elements[6]*=p,Dn.elements[8]*=m,Dn.elements[9]*=m,Dn.elements[10]*=m,e.setFromRotationMatrix(Dn),n.x=a,n.y=c,n.z=l,this}makePerspective(t,e,n,s,r,a,c=Cn,l=!1){let o=this.elements,p=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,A;if(l)g=r/(a-r),A=a*r/(a-r);else if(c===Cn)g=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(c===lr)g=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=p,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=m,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=A,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=Cn,l=!1){let o=this.elements,p=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,A;if(l)g=1/(a-r),A=a/(a-r);else if(c===Cn)g=-2/(a-r),A=-(a+r)/(a-r);else if(c===lr)g=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=p,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=m,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=g,o[14]=A,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};no.prototype.isMatrix4=!0;var ye=no,vs=new st,Dn=new ye,U0=new st(0,0,0),O0=new st(1,1,1),Si=new st,Zr=new st,mn=new st,Kh=new ye,Zh=new Ln,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],l=s[1],o=s[5],p=s[9],m=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-de(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,o),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k0=0,$h=new st,xs=new Ln,ci=new ye,$r=new st,er=new st,z0=new st,H0=new Ln,tu=new st(1,0,0),eu=new st(0,1,0),nu=new st(0,0,1),iu={type:"added"},G0={type:"removed"},ys={type:"childadded",child:null},Yl={type:"childremoved",child:null},ql=!0,Ql=!0,xn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new Ri,n=new Ln,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ie}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(er,$r,this.up):ci.lookAt($r,er,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ci),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),ys.child=t,this.dispatchEvent(ys),ys.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let o=0,p=l.length;o<p;o++){let m=l[o];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,o=this.material.length;l<o;l++)c.push(r(t.materials,this.material[l]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(t.animations,l))}}if(e){let c=a(t.geometries),l=a(t.materials),o=a(t.textures),p=a(t.images),m=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),o.length>0&&(n.textures=o),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(c){let l=[];for(let o in c){let p=c[o];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};xn.DEFAULT_UP=new st(0,1,0);var Rn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,c=this._targetRay,l=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let A of t.hand.values()){let x=e.getJointPose(A,n),h=this._getHandJoint(o,A);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let p=o.joints["index-finger-tip"],m=o.joints["thumb-tip"],u=p.position.distanceTo(m.position),d=.02,g=.005;o.inputState.pinching&&u>d+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&u<=d-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=I0(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return fe.workingToColorSpace(je.copy(this),t),Math.round(de(je.r*255,0,255))*65536+Math.round(de(je.g*255,0,255))*256+Math.round(de(je.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),c=Math.min(n,s,r),l,o,p=(c+a)/2;if(c===a)l=0,o=0;else{let m=a-c;switch(o=p<=.5?m/(a+c):m/(2-a-c),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=o,t.l=p,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=$e){fe.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Yi),Fn.s===0&&(Fn.h=Yi.h),Yi.s===0&&(Yi.h=Fn.h);let n=Hl(Fn.h,Yi.h,e),s=Hl(Fn.s,Yi.s,e),r=Hl(Fn.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ae;ae.NAMES=ju;var fr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new st,hi=new st,Jl=new st,ui=new st,_s=new st,Ms=new st,su=new st,Kl=new st,Zl=new st,$l=new st,tc=new Xt,ec=new Xt,nc=new Xt,dr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),Jl.subVectors(t,e);let a=Bn.dot(Bn),c=Bn.dot(hi),l=Bn.dot(Jl),o=hi.dot(hi),p=hi.dot(Jl),m=a*o-c*c;if(m===0)return r.set(0,0,0),null;let u=1/m,d=(o*l-c*p)*u,g=(a*p-c*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,c,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(c,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,c;_s.subVectors(s,n),Ms.subVectors(r,n),Kl.subVectors(t,n);let l=_s.dot(Kl),o=Ms.dot(Kl);if(l<=0&&o<=0)return e.copy(n);Zl.subVectors(t,s);let p=_s.dot(Zl),m=Ms.dot(Zl);if(p>=0&&m<=p)return e.copy(s);let u=l*m-p*o;if(u<=0&&l>=0&&p<=0&&l-p>0)return a=l/(l-p),e.copy(n).addScaledVector(_s,a);$l.subVectors(t,r);let d=_s.dot($l),g=Ms.dot($l);if(g>=0&&d<=g)return e.copy(r);let A=d*o-l*g;if(A<=0&&o>=0&&g<=0)return c=o/(o-g),e.copy(n).addScaledVector(Ms,c);let x=p*g-d*m;if(x<=0&&m-p>=0&&d-g>=0)return su.subVectors(r,s),c=(m-p)/(m-p+(d-g)),e.copy(s).addScaledVector(su,c);let h=1/(x+A+u);return a=A*h,c=u*h,e.copy(n).addScaledVector(_s,a).addScaledVector(Ms,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(nr),ea.subVectors(this.max,nr),bs.subVectors(t.a,nr),ws.subVectors(t.b,nr),As.subVectors(t.c,nr),!ic(W0,bs,ws,As,ea)))return!1;Ti.subVectors(ws,bs),Ei.subVectors(As,ws),qi.subVectors(bs,As);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return ic(e,bs,ws,As,ea)?(na.crossVectors(Ti,Ei),e=[na.x,na.y,na.z],ic(e,bs,ws,As,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new st,new st,new st,new st,new st,new st,new st,new st],Nn=new st,ta=new Li,bs=new st,ws=new st,As=new st,Ti=new st,Ei=new st,qi=new st,nr=new st,ea=new st,na=new st,Qi=new st,W0=[1,0,0,0,1,0,0,0,1];function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let c=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),o=e.dot(Qi),p=n.dot(Qi);if(Math.max(-Math.max(l,o,p),Math.min(l,o,p))>c)return!1}return!0}var Ue=new st,ia=new le,X0=0,De=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):P0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):D0(t,this.array)}};var pr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Y0=new Li,ir=new st,sc=new st,Bs=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(sc)),this.expandByPoint(ir.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q0=0,En=new ye,rc=new xn,Ss=new st,gn=new Li,sr=new Li,Yn=new st,sa=new st,ra=new st,nn=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,gn.min),ra.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let c=e[r];sr.setFromBufferAttribute(c),this.morphTargetsRelative?(sa.addVectors(gn.min,sr.min),ra.addVectors(gn.max,sr.max),gn.expandByPoint(sa),gn.expandByPoint(ra)):(gn.expandByPoint(sr.min),gn.expandByPoint(sr.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let c=e[r],l=this.morphTargetsRelative;for(let o=0,p=c.count;o<p;o++)Yn.fromBufferAttribute(c,o),l&&(Ss.fromBufferAttribute(t,o),Yn.add(Ss)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],l=[],o=new Uint8Array(n.count);for(let E=0;E<n.count;E++)c[E]=new st,l[E]=new st;let p=new st,m=new st,u=new st,d=new le,g=new le,A=new le,x=new st,h=new st;function v(E,S,I){o[E]=o[S]=o[I]=1,p.fromBufferAttribute(n,E),m.fromBufferAttribute(n,S),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),A.fromBufferAttribute(r,I),m.sub(p),u.sub(p),g.sub(d),A.sub(d);let U=1/(g.x*A.y-A.x*g.y);isFinite(U)&&(x.copy(m).multiplyScalar(A.y).addScaledVector(u,-g.y).multiplyScalar(U),h.copy(u).multiplyScalar(g.x).addScaledVector(m,-A.x).multiplyScalar(U),c[E].add(x),c[S].add(x),c[I].add(x),l[E].add(h),l[S].add(h),l[I].add(h))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,S=w.length;E<S;++E){let I=w[E],U=I.start,O=I.count;for(let G=U,F=Math.min(t.count,U+O);G<F;G+=3)v(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new st,M=new st,y=new st,f=new st;function _(E){y.fromBufferAttribute(s,E),f.copy(y);let S=c[E];b.copy(S),b.sub(y.multiplyScalar(y.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),M.crossVectors(f,S);let U=M.dot(l[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,U)}for(let E=0,S=n.count;E<S;++E)o[E]&&_(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,a=new st,c=new st,l=new st,o=new st,p=new st,m=new st;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),A=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,x),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),o.fromBufferAttribute(n,x),c.add(p),l.add(p),o.add(p),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(c,l){let o=c.array,p=c.itemSize,m=c.normalized,u=new o.constructor(l.length*p),d=0,g=0;for(let A=0,x=l.length;A<x;A++){c.isInterleavedBufferAttribute?d=l[A]*c.data.stride+c.offset:d=l[A]*p;for(let h=0;h<p;h++)u[g++]=o[d++]}return new De(u,p,m)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],o=t(l,n);e.setAttribute(c,o)}let r=this.morphAttributes;for(let c in r){let l=[],o=r[c];for(let p=0,m=o.length;p<m;p++){let u=o[p],d=t(u,n);l.push(d)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let o=a[c];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(t[o]=l[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let o=n[l];t.data.attributes[l]=o.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],p=[];for(let m=0,u=o.length;m<u;m++){let d=o[m];p.push(d.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let p=s[o];this.setAttribute(o,p.clone(e))}let r=t.morphAttributes;for(let o in r){let p=[],m=r[o];for(let u=0,d=m.length;u<d;u++)p.push(m[u].clone(e));this.morphAttributes[o]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,p=a.length;o<p;o++){let m=a[o];this.addGroup(m.start,m.count,m.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new st,Q0=new st,j0=new ie,Un=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||j0.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J0=0,Ki=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=ks,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=_c,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new st,oc=new st,aa=new st,oa=new st,Oa=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),c=oa.dot(this.direction),l=-oa.dot(aa),o=oa.lengthSq(),p=Math.abs(1-a*a),m,u,d,g;if(p>0)if(m=a*l-c,u=a*c-l,g=r*p,m>=0)if(u>=-g)if(u<=g){let A=1/p;m*=A,u*=A,d=m*(m+a*u+2*c)+u*(a*m+u+2*l)+o}else u=r,m=Math.max(0,-(a*u+c)),d=-m*m+u*(u+2*l)+o;else u=-r,m=Math.max(0,-(a*u+c)),d=-m*m+u*(u+2*l)+o;else u<=-g?(m=Math.max(0,-(-a*r+c)),u=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+u*(u+2*l)+o):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+o):(m=Math.max(0,-(a*r+c)),u=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+u*(u+2*l)+o);else u=a>0?-r:r,m=Math.max(0,-(a*u+c)),d=-m*m+u*(u+2*l)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(oc).addScaledVector(aa,u),d}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,l=n+a;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,l,o=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return o>=0?(n=(t.min.x-u.x)*o,s=(t.max.x-u.x)*o):(n=(t.max.x-u.x)*o,s=(t.min.x-u.x)*o),p>=0?(r=(t.min.y-u.y)*p,a=(t.max.y-u.y)*p):(r=(t.max.y-u.y)*p,a=(t.min.y-u.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(c=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(c=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,c=this.direction,l=c.x,o=c.y,p=c.z,m=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,A=e.y-a.y,x=e.z-a.z,h=n.x-a.x,v=n.y-a.y,w=n.z-a.z,b=Math.abs(l),M=Math.abs(o),y=Math.abs(p),f,_,E,S,I,U,O,G,F,z,k,W;if(b>=M&&b>=y?(E=l,U=m,F=g,W=h,l>=0?(f=o,_=p,S=u,I=d,O=A,G=x,z=v,k=w):(f=p,_=o,S=d,I=u,O=x,G=A,z=w,k=v)):M>=y?(E=o,U=u,F=A,W=v,o>=0?(f=p,_=l,S=d,I=m,O=x,G=g,z=w,k=h):(f=l,_=p,S=m,I=d,O=g,G=x,z=h,k=w)):(E=p,U=d,F=x,W=w,p>=0?(f=l,_=o,S=m,I=u,O=g,G=A,z=h,k=v):(f=o,_=l,S=u,I=m,O=A,G=g,z=v,k=h)),E===0)return null;let X=f/E,Q=_/E,Z=1/E,P=S-X*U,R=I-Q*U,N=O-X*F,H=G-Q*F,j=z-X*W,q=k-Q*W,$=j*H-q*N,D=P*q-R*j,at=N*R-H*P;if(s){if($<0||D<0||at<0)return null}else if(($<0||D<0||at<0)&&($>0||D>0||at>0))return null;let et=$+D+at;if(et===0)return null;let V=Z*($*U+D*F+at*W);return(et>0?V<0:V>0)?null:this.at(V/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ka=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new ye,ji=new Oa,la=new Bs,au=new st,ca=new st,ha=new st,ua=new st,ou=new st,lu=new st,cu=new st,fa=new le,da=new le,pa=new le,lc=new Xt,ma=new Xt,hu=new st,ga=new st,Ce=class extends xn{constructor(t=new nn,e=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ma.setScalar(0);for(let o=0,p=a.length;o<p;o++){let m=l[o];m!==0&&(lc.fromBufferAttribute(a[o],e),c?ma.addScaledVector(lc,m):ma.addScaledVector(lc.sub(n),m))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(la.containsPoint(ji.origin)===!1&&(ji.intersectSphere(la,au)===null||ji.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,c=r.index,l=r.attributes.position,o=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,u=r.groups,d=r.drawRange;if(c!==null)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let x=u[g],h=a[x.materialIndex],v=Math.max(x.start,d.start),w=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let b=v,M=w;b<M;b+=3){let y=c.getX(b),f=c.getX(b+1),_=c.getX(b+2);s=va(this,h,t,n,o,p,m,y,f,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let x=g,h=A;x<h;x+=3){let v=c.getX(x),w=c.getX(x+1),b=c.getX(x+2);s=va(this,a,t,n,o,p,m,v,w,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,A=u.length;g<A;g++){let x=u[g],h=a[x.materialIndex],v=Math.max(x.start,d.start),w=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let b=v,M=w;b<M;b+=3){let y=b,f=b+1,_=b+2;s=va(this,h,t,n,o,p,m,y,f,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let x=g,h=A;x<h;x+=3){let v=x,w=x+1,b=x+2;s=va(this,a,t,n,o,p,m,v,w,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function K0(i,t,e,n,s,r,a,c){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,c):l=n.intersectTriangle(s,r,a,t.side===Bi,c),l===null)return null;ga.copy(c),ga.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(ga);return o<e.near||o>e.far?null:{distance:o,point:ga.clone(),object:i}}function va(i,t,e,n,s,r,a,c,l,o){i.getVertexAttribute("position",c,ca),i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",o,ua);let p=K0(i,t,e,n,ca,ha,ua,hu);if(p){let m=new st;dr.getBarycoord(hu,ca,ha,ua,m),s&&(i.getVertexAttribute("uv",c,fa),i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",o,pa),p.uv=new le().addScaledVector(fa,m.x).addScaledVector(da,m.y).addScaledVector(pa,m.z)),r&&(i.getVertexAttribute("uv1",c,fa),i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",o,pa),p.uv1=new le().addScaledVector(fa,m.x).addScaledVector(da,m.y).addScaledVector(pa,m.z)),a&&(i.getVertexAttribute("normal",c,ou),i.getVertexAttribute("normal",l,lu),i.getVertexAttribute("normal",o,cu),p.normal=new st().addScaledVector(ou,m.x).addScaledVector(lu,m.y).addScaledVector(cu,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let u={a:c,b:l,c:o,normal:new st,materialIndex:0};dr.getNormal(ca,ha,ua,u.normal),p.face=u,p.barycoord=m}return p}var Ii=class extends Je{constructor(t=null,e=1,n=1,s,r,a,c,l,o=Ae,p=Ae,m,u){super(null,a,c,l,o,p,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ji=new Bs,Z0=new le(.5,.5),xa=new st,Zi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],l=r[2],o=r[3],p=r[4],m=r[5],u=r[6],d=r[7],g=r[8],A=r[9],x=r[10],h=r[11],v=r[12],w=r[13],b=r[14],M=r[15];if(s[0].setComponents(o-a,d-p,h-g,M-v).normalize(),s[1].setComponents(o+a,d+p,h+g,M+v).normalize(),s[2].setComponents(o+c,d+m,h+A,M+w).normalize(),s[3].setComponents(o-c,d-m,h-A,M-w).normalize(),n)s[4].setComponents(l,u,x,b).normalize(),s[5].setComponents(o-l,d-u,h-x,M-b).normalize();else if(s[4].setComponents(o-l,d-u,h-x,M-b).normalize(),e===Cn)s[5].setComponents(o+l,d+u,h+x,M+b).normalize();else if(e===lr)s[5].setComponents(l,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Z0.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new ye,za=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vr=class extends Je{constructor(t=[],e=gi,n,s,r,a,c,l,o,p){super(t,e,n,s,r,a,c,l,o,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var mi=class extends Je{constructor(t,e,n=On,s,r,a,c=Ae,l=Ae,o,p=Jn,m=1){if(p!==Jn&&p!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,c,l,p,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xr=class extends mi{constructor(t,e=On,n=gi,s,r,a=Ae,c=Ae,l,o=Jn){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,c,l,o),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ns=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],o=[],p=[],m=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(o,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(m,2));function g(A,x,h,v,w,b,M,y,f,_,E){let S=b/f,I=M/_,U=b/2,O=M/2,G=y/2,F=f+1,z=_+1,k=0,W=0,X=new st;for(let Q=0;Q<z;Q++){let Z=Q*I-O;for(let P=0;P<F;P++){let R=P*S-U;X[A]=R*v,X[x]=Z*w,X[h]=G,o.push(X.x,X.y,X.z),X[A]=0,X[x]=0,X[h]=y>0?1:-1,p.push(X.x,X.y,X.z),m.push(P/f),m.push(1-Q/_),k+=1}}for(let Q=0;Q<_;Q++)for(let Z=0;Z<f;Z++){let P=u+Z+F*Q,R=u+Z+F*(Q+1),N=u+(Z+1)+F*(Q+1),H=u+(Z+1)+F*Q;l.push(P,R,H),l.push(R,N,H),W+=6}c.addGroup(d,W,E),d+=W,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $i=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,c=Math.floor(n),l=Math.floor(s),o=c+1,p=l+1,m=t/c,u=e/l,d=[],g=[],A=[],x=[];for(let h=0;h<p;h++){let v=h*u-a;for(let w=0;w<o;w++){let b=w*m-r;g.push(b,-v,0),A.push(0,0,1),x.push(w/c),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<c;v++){let w=v+o*h,b=v+o*(h+1),M=v+1+o*(h+1),y=v+1+o*h;d.push(w,b,y),d.push(b,M,y)}this.setIndex(d),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(A,3)),this.setAttribute("uv",new sn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Ju={clone:is,merge:Ke},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=$0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ga=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let c=n+a>>>1;t<e[c]?a=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case uc:r=t,c=2*e-n;break;case fc:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,l=2*n-e;break;case fc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let o=(n-e)*.5,p=this.valueSize;this._weightPrev=o/(e-c),this._weightNext=o/(l-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,o=l-c,p=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),A=g*g,x=A*g,h=-u*x+2*u*A-u*g,v=(1+u)*x+(-1.5-2*u)*A+(-.5+u)*g+1,w=(-1-d)*x+(1.5+d)*A+.5*g,b=d*x-d*A;for(let M=0;M!==c;++M)r[M]=h*a[p+M]+v*a[o+M]+w*a[l+M]+b*a[m+M];return r}},Xa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,o=l-c,p=(n-e)/(s-e),m=1-p;for(let u=0;u!==c;++u)r[u]=a[o+u]*m+a[l+u]*p;return r}},Ya=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,o=l-c,p=this.inTangents,m=this.outTangents;if(!p||!m){let g=(n-e)/(s-e),A=1-g;for(let x=0;x!==c;++x)r[x]=a[o+x]*A+a[l+x]*g;return r}let u=c*2,d=t-1;for(let g=0;g!==c;++g){let A=a[o+g],x=a[l+g],h=d*u+g*2,v=m[h],w=m[h+1],b=t*u+g*2,M=p[b],y=p[b+1],f=ip(n,e,v,M,s);r[g]=Ku(f,A,w,y,x)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let c=Ku(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let l=np(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(s!==void 0&&L0(s))for(let c=0,l=s.length;c!==l;++c){let o=s[c];if(isNaN(o)){te("KeyframeTrack: Value is not a valid number.",this,c,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,a=1;for(let c=1;c<r;++c){let l=!1,o=t[c],p=t[c+1];if(o!==p&&(c!==1||o!==t[0]))if(s)l=!0;else{let m=c*n,u=m-n,d=m+n;for(let g=0;g!==n;++g){let A=e[m+g];if(A!==e[u+g]||A!==e[d+g]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let m=c*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[m+d]}++a}}if(r>0){t[a]=t[r];for(let c=r*n,l=a*n,o=0;o!==n;++o)e[l+o]=e[c+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Da;var Di=class extends yn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=rr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="color";var ja=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Ja=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(n-e)/(s-e),o=t*c;for(let p=o+c;o!==p;o+=4)Ln.slerpFlat(r,0,a,o-c,a,o,l);return r}},_r=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends yn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=rr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,n){let s=this,r=!1,a=0,c=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,c),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,m){return o.push(p,m),this},this.removeHandler=function(p){let m=o.indexOf(p);return m!==-1&&o.splice(m,2),this},this.getHandler=function(p){for(let m=0,u=o.length;m<u;m+=2){let d=o[m],g=o[m+1];if(d.global&&(d.lastIndex=0),d.test(p))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zu=new Za,$a=class{constructor(t){this.manager=t!==void 0?t:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=new st,Ma=new Ln,qn=new st,Mr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,Ma,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,Ma,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_a,Ma,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,Ma,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new st,mu=new le,gu=new le,tn=class extends Mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/o,s*=a.width/l,n*=a.height/o}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var to=class extends Mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,c=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,c-=p*this.view.offsetY,l=c-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var br=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Es=-90,Cs=1,Us=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Es,Cs,t,e);s.layers=this.layers,this.add(s);let r=new tn(Es,Cs,t,e);r.layers=this.layers,this.add(r);let a=new tn(Es,Cs,t,e);a.layers=this.layers,this.add(a);let c=new tn(Es,Cs,t,e);c.layers=this.layers,this.add(c);let l=new tn(Es,Cs,t,e);l.layers=this.layers,this.add(l);let o=new tn(Es,Cs,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,l]=e;for(let o of e)this.remove(o);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,l,o,p]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qc="\\[\\]\\.:\\/",sp=new RegExp("["+qc+"]","g"),Qc="[^"+qc+"]",rp="[^"+qc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Qc),op=/(WCOD+)?/.source.replace("WCOD",rp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),hp=new RegExp("^"+ap+op+lp+cp+"$"),up=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],dc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(t){let e=hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===o){o=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;te("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=dc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var th=class th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};th.prototype.isMatrix2=!0;var pc=th;function jc(i,t,e,n){let s=fp(n);switch(e){case Bc:return i*t;case Uc:return i*t/s.components*s.byteLength;case fo:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case Nc:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case go:case xo:return Math.max(i,8)*Math.max(t,8)/2;case _o:case Mo:case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Lr:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ir:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case _n:case Ic:return{byteLength:1,components:1};case zs:case Pc:case kn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case On:case co:case rn:return{byteLength:4,components:1};case Dc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(l,o){let p=l.array,m=l.usage,u=p.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,p,m),l.onUploadCallback();let g;if(p instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)g=i.HALF_FLOAT;else if(p instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)g=i.SHORT;else if(p instanceof Uint32Array)g=i.UNSIGNED_INT;else if(p instanceof Int32Array)g=i.INT;else if(p instanceof Int8Array)g=i.BYTE;else if(p instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:d,type:g,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,p){let m=o.array,u=o.updateRanges;if(i.bindBuffer(p,l),u.length===0)i.bufferSubData(p,0,m);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let A=u[d],x=u[g];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++d,u[d]=x)}u.length=d+1;for(let g=0,A=u.length;g<A;g++){let x=u[g];i.bufferSubData(p,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l,o){return l.start-o.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(i.deleteBuffer(o.buffer),t.delete(l))}function c(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=t.get(l);if(p===void 0)t.set(l,e(l,o));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,o),p.version=l.version}}return{get:r,remove:a,update:c}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,om=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:gp,alphahash_pars_fragment:vp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:_p,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Ap,batching_vertex:Sp,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Fp,color_fragment:Bp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Op,common:kp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:qp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:jp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:Kp,fog_vertex:Zp,fog_pars_vertex:$p,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:vm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Am,map_particle_pars_fragment:Sm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Dm,normal_fragment_maps:Fm,normal_pars_fragment:Bm,normal_pars_vertex:Nm,normal_vertex:Um,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:qm,dithering_pars_fragment:Qm,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Zm,shadowmap_vertex:$m,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:vg,backgroundCube_frag:xg,cube_vert:yg,cube_frag:_g,depth_vert:Mg,depth_frag:bg,distance_vert:wg,distance_frag:Ag,equirect_vert:Sg,equirect_frag:Tg,linedashed_vert:Eg,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Lg,meshlambert_vert:Ig,meshlambert_frag:Pg,meshmatcap_vert:Dg,meshmatcap_frag:Fg,meshnormal_vert:Bg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Og,meshphysical_vert:kg,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Vg,points_frag:Wg,shadow_vert:Xg,shadow_frag:Yg,sprite_vert:qg,sprite_frag:Qg},Br=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:ts});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),c=e.minFilter;return e.minFilter===vi&&(e.minFilter=en),new Us(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Ce(new Ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jo(i,t,e){return new Br(i,{minFilter:vi,generateMipmaps:t,type:kn,colorSpace:ar,depthBuffer:e})}function Gs(i,t,e){return new Re({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Fe,blending:ts,depthTest:!1,depthWrite:!1})}function $u(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jg=256,ef=256,Jg=512,ih=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),jg),c=Math.min(2*a,ef),l=2/c,o=2/a,p=Math.max(Math.sqrt(Math.max(r*r-o*o/3-l*l/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jo(a,!1,!1),n.texture.minFilter=en);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(p*p),u.level.value=Math.log2(m.width/c),u.sourceSize.value=c,u.radius.value=a>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yo(s),ef),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ei={basic:{uniforms:Ke([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Ke([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Ke([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Ke([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Ke([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ae(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Ke([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Ke([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Ke([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Ke([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Ke([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Ke([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Ke([zt.common,zt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Ke([zt.lights,zt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:Ke([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var qo={r:0,b:0,g:0},Zg=new ye,bf=new ie;bf.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let a=new ae(0),c=s===!0?0:1,l,o,p=null,m=0,u=null,d=new WeakMap,g=null;function A(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let f=y.mapping;(f===gi||f===Ni||f===Ar||f===Sr)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(M):y=t.get(y)}return y}function x(M){let y=M.background,f=d.get(M);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},d.set(M,f));let _=M.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==_){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new ih(i)),f.renderTarget=g.fromTexture(y,_,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function h(M){let y=!1,f=A(M);f===null?w(a,c):f&&f.isColor&&(w(f,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,y){let f=A(y);f&&f.isCubeTexture?(o===void 0&&(o=new Ce(new Ns(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:is(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(_,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=f,o.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(bf),o.material.toneMapped=fe.getTransfer(f.colorSpace)!==xe,(p!==f||m!==f.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,p=f,m=f.version,u=i.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ce(new $i(2,2),new Re({name:"BackgroundMaterial",uniforms:is(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(f.colorSpace)!==xe,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(p!==f||m!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,p=f,m=f.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function w(M,y){M.getRGB(qo,Yc(i)),e.buffers.color.setClear(qo.r,qo.g,qo.b,y,r)}function b(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,w(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,w(a,c)},render:h,addToRenderList:v,dispose:b}}function t1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function c(I,U,O,G,F){let z=!1,k=m(I,G,O,U);r!==k&&(r=k,o(r.object)),z=d(I,G,O,F),z&&g(I,G,O,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(I,U,O,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function o(I){return i.bindVertexArray(I)}function p(I){return i.deleteVertexArray(I)}function m(I,U,O,G){let F=G.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let k=I.isInstancedMesh===!0?I.id:0,W=z[k];W===void 0&&(W={},z[k]=W);let X=W[O.id];X===void 0&&(X={},W[O.id]=X);let Q=X[F];return Q===void 0&&(Q=u(l()),X[F]=Q),Q}function u(I){let U=[],O=[],G=[];for(let F=0;F<e;F++)U[F]=0,O[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:G,object:I,attributes:{},index:null}}function d(I,U,O,G){let F=r.attributes,z=U.attributes,k=0,W=O.getAttributes();for(let X in W)if(W[X].location>=0){let Z=F[X],P=z[X];if(P===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),Z===void 0||Z.attribute!==P||P&&Z.data!==P.data)return!0;k++}return r.attributesNum!==k||r.index!==G}function g(I,U,O,G){let F={},z=U.attributes,k=0,W=O.getAttributes();for(let X in W)if(W[X].location>=0){let Z=z[X];Z===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));let P={};P.attribute=Z,Z&&Z.data&&(P.data=Z.data),F[X]=P,k++}r.attributes=F,r.attributesNum=k,r.index=G}function A(){let I=r.newAttributes;for(let U=0,O=I.length;U<O;U++)I[U]=0}function x(I){h(I,0)}function h(I,U){let O=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;O[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),F[I]!==U&&(i.vertexAttribDivisor(I,U),F[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let O=0,G=U.length;O<G;O++)U[O]!==I[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function w(I,U,O,G,F,z,k){k===!0?i.vertexAttribIPointer(I,U,O,F,z):i.vertexAttribPointer(I,U,O,G,F,z)}function b(I,U,O,G){A();let F=G.attributes,z=O.getAttributes(),k=U.defaultAttributeValues;for(let W in z){let X=z[W];if(X.location>=0){let Q=F[W];if(Q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let Z=Q.normalized,P=Q.itemSize,R=t.get(Q);if(R===void 0)continue;let N=R.buffer,H=R.type,j=R.bytesPerElement,q=H===i.INT||H===i.UNSIGNED_INT||Q.gpuType===co;if(Q.isInterleavedBufferAttribute){let $=Q.data,D=$.isInterleavedBuffer===!0?$.stride:$.itemSize,at=Q.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)h(X.location+et,$.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let et=0;et<X.locationSize;et++)x(X.location+et);i.bindBuffer(i.ARRAY_BUFFER,N);for(let et=0;et<X.locationSize;et++)w(X.location+et,P/X.locationSize,H,Z,D*j,(at+P/X.locationSize*et)*j,q)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)h(X.location+$,Q.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<X.locationSize;$++)x(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,N);for(let $=0;$<X.locationSize;$++)w(X.location+$,P/X.locationSize,H,Z,P*j,P/X.locationSize*$*j,q)}}else if(k!==void 0){let Z=k[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(X.location,Z);break;case 3:i.vertexAttrib3fv(X.location,Z);break;case 4:i.vertexAttrib4fv(X.location,Z);break;default:i.vertexAttrib1fv(X.location,Z)}}}}v()}function M(){E();for(let I in n){let U=n[I];for(let O in U){let G=U[O];for(let F in G){let z=G[F];for(let k in z)p(z[k].object),delete z[k];delete G[F]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let O in U){let G=U[O];for(let F in G){let z=G[F];for(let k in z)p(z[k].object),delete z[k];delete G[F]}}delete n[I.id]}function f(I){for(let U in n){let O=n[U];for(let G in O){let F=O[G];if(F[I.id]===void 0)continue;let z=F[I.id];for(let k in z)p(z[k].object),delete z[k];delete F[I.id]}}}function _(I){for(let U in n){let O=n[U],G=I.isInstancedMesh===!0?I.id:0,F=O[G];if(F!==void 0){for(let z in F){let k=F[z];for(let W in k)p(k[W].object),delete k[W];delete F[z]}delete O[G],Object.keys(O).length===0&&delete n[U]}}}function E(){S(),a=!0,r!==s&&(r=s,o(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:A,enableAttribute:x,disableUnusedAttributes:v}}function e1(i,t,e){let n;function s(l){n=l}function r(l,o){i.drawArrays(n,l,o),e.update(o,n,1)}function a(l,o,p){p!==0&&(i.drawArraysInstanced(n,l,o,p),e.update(o,n,p))}function c(l,o,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,o,0,p);let u=0;for(let d=0;d<p;d++)u+=o[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function n1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Mn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let _=f===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==_n&&f!==rn&&!_&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",p=l(o);p!==o&&(ee("WebGLRenderer:",o,"not supported, using",p,"instead."),o=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:M,samples:y}}function i1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,c=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let d=m.length!==0||u||n!==0||s;return s=u,n=m.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=p(m,u,0)},this.setState=function(m,u,d){let g=m.clippingPlanes,A=m.clipIntersection,x=m.clipShadows,h=i.get(m);if(!s||g===null||g.length===0||r&&!x)r?p(null):o();else{let v=r?0:n,w=v*4,b=h.clippingState||null;l.value=b,b=p(g,u,w,d);for(let M=0;M!==w;++M)b[M]=e[M];h.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=v}};function o(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(m,u,d,g){let A=m!==null?m.length:0,x=null;if(A!==0){if(x=l.value,g!==!0||x===null){let h=d+A*4,v=u.matrixWorldInverse;c.getNormalMatrix(v),(x===null||x.length<h)&&(x=new Float32Array(h));for(let w=0,b=d;w!==A;++w,b+=4)a.copy(m[w]).applyMatrix4(v,c),a.normal.toArray(x,b),x[b+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,x}}var nf=256,s1=3,r1=20,wf=256,Af=16,a1=3,o1=new st,l1=new ae,Ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:c=o1}=r,l=this._renderer;this._setSize(a);let o=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(l1));let x=new Us(n,s,p);return x.position.copy(c),x.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=A,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,Yo(t))}_fromTexture(t,e){t.mapping===gi||t.mapping===Ni?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jo(t,!1,!1),n=Math.log2(t)-s1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=h1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Af);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-a1)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=c>0?Math.log2(e)+.5*Math.log2(6/(wf*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function h1(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function u1(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function f1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ar||d===Sr)if(t.has(u)){let g=t.get(u).texture;return c(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let A=new Br(g.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",o),c(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Ar||d===Sr,A=d===gi||d===Ni;if(g||A){let x=e.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Ko(i)),x=g?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let v=u.image;return g&&v&&v.height>0||A&&v&&l(v)?(n===null&&(n=new Ko(i)),x=g?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",p),x.texture):null}}}return u}function c(u,d){return d===Ar?u.mapping=gi:d===Sr&&(u.mapping=Ni),u}function l(u){let d=0,g=6;for(let A=0;A<g;A++)u[A]!==void 0&&d++;return d===g}function o(u){let d=u.target;d.removeEventListener("dispose",o);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(u){let d=u.target;d.removeEventListener("dispose",p);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function d1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function c(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",c),delete s[g.id],a.unregister(g);let A=r.get(g);A&&(t.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",c),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function p(g){let A=g.attributes;for(let x in A)t.update(A[x],i.ARRAY_BUFFER)}function m(g){let A=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let v=A!==null?A.count:x.count-1,w=x.count>=65535?mr:pr,b=new w(Math.ceil(v/3)*6,1),M=b.array;if(A!==null){let f=A.array;h=A.version;for(let _=0,E=0;_<v;_+=3){let S=f[_+0],I=f[_+1],U=f[_+2];M[E++]=S,M[E++]=I,M[E++]=I,M[E++]=U,M[E++]=U,M[E++]=S}}else{h=x.version;for(let f=0,_=0;f<v;f+=3){let E=f+0,S=f+1,I=f+2;M[_++]=E,M[_++]=S,M[_++]=S,M[_++]=I,M[_++]=I,M[_++]=E}}b.version=h;let y=r.get(g);y&&t.remove(y),r.set(g,b)}function u(g){let A=r.get(g);if(A){let x=g.index;x!==null&&A.version<x.version&&m(g)}else m(g);return r.get(g)}function d(){for(let g in s){let A=s[g].deref();A!==void 0&&l(A)}}return{get:o,update:p,getWireframeAttribute:u,dispose:d}}function m1(i,t,e){let n;function s(m){n=m}let r,a;function c(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function o(m,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,m*a,d),e.update(u,n,d))}function p(m,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,d);let A=0;for(let x=0;x<d;x++)A+=u[x];e.update(A,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=o,this.renderMultiDraw=p}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,t,e){let n=new WeakMap,s=new Xt;function r(a,c,l){let o=a.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=p!==void 0?p.length:0,u=n.get(c);if(u===void 0||u.count!==m){let E=function(){f.dispose(),n.delete(c),c.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),A===!0&&(w=3);let b=c.attributes.position.count*w,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*M*4*m),f=new hr(y,b,M,m);f.type=rn,f.needsUpdate=!0;let _=w*4;for(let S=0;S<m;S++){let I=x[S],U=h[S],O=v[S],G=b*M*4*S;for(let F=0;F<I.count;F++){let z=F*_;d===!0&&(s.fromBufferAttribute(I,F),y[G+z+0]=s.x,y[G+z+1]=s.y,y[G+z+2]=s.z,y[G+z+3]=0),g===!0&&(s.fromBufferAttribute(U,F),y[G+z+4]=s.x,y[G+z+5]=s.y,y[G+z+6]=s.z,y[G+z+7]=0),A===!0&&(s.fromBufferAttribute(O,F),y[G+z+8]=s.x,y[G+z+9]=s.y,y[G+z+10]=s.z,y[G+z+11]=O.itemSize===4?s.w:1)}}u={count:m,texture:f,size:new le(b,M)},n.set(c,u),c.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let A=0;A<o.length;A++)d+=o[A];let g=c.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function x1(i,t,e,n,s){let r=new WeakMap;function a(o){let p=s.render.frame,m=o.geometry,u=t.get(o,m);if(r.get(u)!==p&&(t.update(u),r.set(u,p)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),r.get(o)!==p&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,p))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==p&&(d.update(),r.set(d,p))}return u}function c(){r=new WeakMap}function l(o){let p=o.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:c}}var y1={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Sc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function _1(i,t,e,n,s,r){let a=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,o=null,p=new nn;p.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new sn([0,2,0,0,2,0],2));let m=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(p,m),d=new to(-1,1,1,-1,0,1),g=null,A=null,x=!1,h,v=null,w=[],b=!1,M=performance.now();this.setSize=function(y,f){a.setSize(y,f),c!==null&&c.setSize(y,f),l!==null&&l.setSize(y,f);for(let _=0;_<w.length;_++){let E=w[_];E.setSize&&E.setSize(y,f)}},this.setEffects=function(y){w=y,b=w.length>0&&w[0].isRenderPass===!0;let f=a.width,_=a.height;w.length>0&&c===null&&(c=new vn(f,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(f,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(S=>S.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&o===null&&(o=new mi(f,_),r===!0&&(o.format=$n,o.type=ns)),a.dispose(),a.depthTexture=E?o:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(f,_),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(y,f){if(x||y.toneMapping===Zn&&w.length===0)return!1;if(v=f,f!==null){let _=f.width,E=f.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return b===!1&&y.setRenderTarget(a),h=y.toneMapping,y.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=h,x=!0;let f=performance.now(),_=(f-M)/1e3;M=f;let E=a,S=c;for(let I=0;I<w.length;I++){let U=w[I];U.enabled!==!1&&(U.render(y,S,E,_),U.needsSwap!==!1&&(E=S,S=S===c?l:c))}if(g!==y.outputColorSpace||A!==y.toneMapping){g=y.outputColorSpace,A=y.toneMapping,m.defines={},fe.getTransfer(g)===xe&&(m.defines.SRGB_TRANSFER="");let I=y1[A];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(v),y.render(u,d),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),p.dispose(),m.dispose()}}var Sf=new Je,Tf=new mi(1,1),Ef=new xr(1),Cf=new hr,Rf=new Ua,Lf=new vr,sf=[],rf=[],af=new Float32Array(16),of=new Float32Array(9),lf=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),He(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),He(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),He(e,n)}}function C1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function tl(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tl(Tf):r=Sf,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tl(Ef):r=Lf,e.setTextureCube(t||r,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cf,s)}function z1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return w1;case 35666:return A1;case 35674:return S1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return L1;case 35669:case 35673:return I1;case 5125:return P1;case 36294:return D1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return k1}}function H1(i,t){i.uniform1fv(this.addr,t)}function G1(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function V1(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function X1(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y1(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q1(i,t){i.uniform1iv(this.addr,t)}function j1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function K1(i,t){i.uniform4iv(this.addr,t)}function Z1(i,t){i.uniform1uiv(this.addr,t)}function $1(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tl(Tf):a=Sf;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function iv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rf,r[a])}function sv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tl(Ef):a=Lf;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function rv(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cf,r[a])}function av(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return Y1;case 35676:return q1;case 5124:case 35670:return Q1;case 35667:case 35671:return j1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return Z1;case 36294:return $1;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z1(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=av(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function ov(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,c=r[1],l=r[2]==="]",o=r[3];if(l&&(c=c|0),o===void 0||o==="["&&a+2===s){cf(e,o===void 0?new sh(c,i,t):new rh(c,i,t));break}else{let m=e.map[c];m===void 0&&(m=new ah(c),cf(e,m)),e=m}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=t.getActiveUniform(e,a),l=t.getUniformLocation(e,c.name);ov(c,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let c=e[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lv=37297,cv=0;function hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}var uf=new ie;function uv(i){fe._getMatrix(uf,fe.workingColorSpace,i);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hv(i.getShaderSource(t),c)}else return r}function fv(i,t){let e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dv={[bc]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[Sc]:"ACESFilmic",[Ec]:"AgX",[Cc]:"Neutral",[Tc]:"Custom"};function pv(i,t){let e=dv[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new st;function mv(){fe.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function vv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function Fr(i){return i!==""}function df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(yv,_v)}function _v(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(Mv,bv)}function bv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wv={[wr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Av(i){return wv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Ni]:"ENVMAP_MODE_REFRACTION"};function Tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function Rv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,c=e.fragmentShader,l=Av(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Tv(e),m=Cv(e),u=gv(e),d=vv(r),g=s.createProgram(),A,x,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fr).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fr).join(`
`),x.length>0&&(x+=`
`)):(A=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),x=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?he.tonemapping_pars_fragment:"",e.toneMapping!==Zn?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),a=oh(a),a=df(a,e),a=pf(a,e),c=oh(c),c=df(c,e),c=pf(c,e),a=mf(a),c=mf(c),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=h+A+a,w=h+x+c,b=hf(s,s.VERTEX_SHADER,v),M=hf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(S){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(M)||"",G=I.trim(),F=U.trim(),z=O.trim(),k=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,M);else{let X=ff(s,b,"vertex"),Q=ff(s,M,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+X+`
`+Q)}else G!==""?ee("WebGLProgram: Program Info Log:",G):(F===""||z==="")&&(W=!1);W&&(S.diagnostics={runnable:k,programLog:G,vertexShader:{log:F,prefix:A},fragmentShader:{log:z,prefix:x}})}s.deleteShader(b),s.deleteShader(M),f=new Hs(s,g),_=xv(s,g)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,lv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=M,this}var Lv=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};function Iv(i){return i===Ui||i===Lr||i===Ir}function Pv(i,t,e,n,s,r){let a=new ur,c=new lh,l=new Set,o=[],p=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,_,E,S,I,U){let O=S.fog,G=I.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||F,z),W=u[f.type],X=n.precision;f.precision!==null&&(X=n.getMaxPrecision(f.precision),X!==f.precision&&ee("WebGLProgram.getParameters:",f.precision,"not supported, using",X,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Z=Q!==void 0?Q.length:0,P=0;G.morphAttributes.position!==void 0&&(P=1),G.morphAttributes.normal!==void 0&&(P=2),G.morphAttributes.color!==void 0&&(P=3);let R,N,H,j;if(W){let Nt=ei[W];R=Nt.vertexShader,N=Nt.fragmentShader}else{R=f.vertexShader,N=f.fragmentShader;let Nt=c.getVertexShaderStage(f),Vt=c.getFragmentShaderStage(f);c.update(f,Nt,Vt),H=Nt.id,j=Vt.id}let q=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),D=I.isInstancedMesh===!0,at=I.isBatchedMesh===!0,et=!!f.map,V=!!f.matcap,rt=!!k,J=rt&&k.isPMREMTexture===!0,it=!!f.aoMap,dt=!!f.lightMap,vt=!!f.bumpMap&&f.wireframe===!1,ft=!!f.normalMap,Tt=!!f.displacementMap,bt=!!f.emissiveMap,wt=!!f.metalnessMap,tt=!!f.roughnessMap,At=f.anisotropy>0,L=f.clearcoat>0,ct=f.diffuseRoughness>0,Et=f.dispersion>0,Bt=f.retroreflectivity>0,xt=f.iridescence>0,se=f.sheen>0,Ht=f.transmission>0,Ot=At&&!!f.anisotropyMap,B=L&&!!f.clearcoatMap,T=L&&!!f.clearcoatNormalMap,nt=L&&!!f.clearcoatRoughnessMap,_t=ct&&!!f.diffuseRoughnessMap,gt=xt&&!!f.iridescenceMap,Ct=xt&&!!f.iridescenceThicknessMap,Mt=se&&!!f.sheenColorMap,ht=se&&!!f.sheenRoughnessMap,mt=!!f.specularMap,Lt=!!f.specularColorMap,Ut=!!f.specularIntensityMap,Y=Ht&&!!f.transmissionMap,pt=Ht&&!!f.thicknessMap,St=!!f.gradientMap,Rt=!!f.alphaMap,It=f.alphaTest>0,Pt=!!f.alphaHash,Zt=!!f.extensions,yt=Zn;f.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ne=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Gt={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:R,fragmentShader:N,defines:f.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:X,batching:at,batchingColor:at&&I._colorsTexture!==null,instancing:D,instancingColor:D&&I.instanceColor!==null,instancingMorph:D&&I.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:et,matcap:V,envMap:rt,envMapMode:rt&&k.mapping,envMapPMREM:J,envMapMaxLod:J?ne.length-1:null,envMapSize:J?ne[0].width:null,aoMap:it,lightMap:dt,bumpMap:vt,normalMap:ft,displacementMap:Tt,emissiveMap:bt,normalMapObjectSpace:ft&&f.normalMapType===Uu,normalMapTangentSpace:ft&&f.normalMapType===Oc,packedNormalMap:ft&&f.normalMapType===Oc&&Iv(f.normalMap.format),metalnessMap:wt,roughnessMap:tt,anisotropy:At,anisotropyMap:Ot,clearcoat:L,clearcoatMap:B,clearcoatNormalMap:T,clearcoatRoughnessMap:nt,diffuseRoughness:ct,diffuseRoughnessMap:_t,dispersion:Et,retroreflection:Bt,iridescence:xt,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:se,sheenColorMap:Mt,sheenRoughnessMap:ht,specularMap:mt,specularColorMap:Lt,specularIntensityMap:Ut,transmission:Ht,transmissionMap:Y,thicknessMap:pt,gradientMap:St,opaque:f.transparent===!1&&f.blending===ks&&f.alphaToCoverage===!1,alphaMap:Rt,alphaTest:It,alphaHash:Pt,combine:f.combine,mapUv:et&&d(f.map.channel),aoMapUv:it&&d(f.aoMap.channel),lightMapUv:dt&&d(f.lightMap.channel),bumpMapUv:vt&&d(f.bumpMap.channel),normalMapUv:ft&&d(f.normalMap.channel),displacementMapUv:Tt&&d(f.displacementMap.channel),emissiveMapUv:bt&&d(f.emissiveMap.channel),metalnessMapUv:wt&&d(f.metalnessMap.channel),roughnessMapUv:tt&&d(f.roughnessMap.channel),anisotropyMapUv:Ot&&d(f.anisotropyMap.channel),clearcoatMapUv:B&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(f.sheenRoughnessMap.channel),specularMapUv:mt&&d(f.specularMap.channel),specularColorMapUv:Lt&&d(f.specularColorMap.channel),specularIntensityMapUv:Ut&&d(f.specularIntensityMap.channel),transmissionMapUv:Y&&d(f.transmissionMap.channel),thicknessMapUv:pt&&d(f.thicknessMap.channel),alphaMapUv:Rt&&d(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ft||At),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(et||Rt),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&ft===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:P,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:et&&f.map.isVideoTexture===!0&&fe.getTransfer(f.map.colorSpace)===xe,decodeVideoTextureEmissive:bt&&f.emissiveMap.isVideoTexture===!0&&fe.getTransfer(f.emissiveMap.colorSpace)===xe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Be,flipSided:f.side===Fe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Zt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&f.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function A(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)_.push(E),_.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(x(_,f),h(_,f)),_.push(f.customProgramCacheKey),_.join()}function x(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function h(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let _=u[f.type],E;if(_){let S=ei[_];E=Ju.clone(S.uniforms)}else E=f.uniforms;return E}function w(f,_){let E=p.get(_);return E!==void 0?++E.usedTimes:(E=new Rv(i,_,f,s),o.push(E),p.set(_,E)),E}function b(f){if(--f.usedTimes===0){let _=o.indexOf(f);o[_]=o[o.length-1],o.pop(),p.delete(f.cacheKey),f.destroy()}}function M(f){c.remove(f)}function y(){c.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:M,programs:o,dispose:y}}function Dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,l){i.get(a)[c]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function c(u,d,g,A,x,h){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:x,group:h},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=a(u),v.groupOrder=A,v.renderOrder=u.renderOrder,v.z=x,v.group=h),t++,v}function l(u,d,g,A,x,h,v){v.reversedDepth===!0&&(x=-x);let w=c(u,d,g,A,x,h);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function o(u,d,g,A,x,h){let v=c(u,d,g,A,x,h);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function p(u,d){e.length>1&&e.sort(u||Fv),n.length>1&&n.sort(d||vf),s.length>1&&s.sort(d||vf)}function m(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:m,sort:p}}function Bv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xf,i.set(n,[a])):s>=r.length?(a=new xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ae};break;case"SpotLight":e={position:new st,direction:new st,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ov=0;function kv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zv(i){let t=new Nv,e=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new ye,a=new ye;function c(o){let p=0,m=0,u=0,d=0,g=0,A=0,x=0,h=0,v=0,w=0,b=0,M=0,y=0,f=0,_=0,E=0;o.sort(kv);for(let I=0,U=o.length;I<U;I++){let O=o[I],G=O.color,F=O.intensity,z=O.distance,k=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ui?k=O.shadow.map.texture:k=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)p+=G.r*F,m+=G.g*F,u+=G.b*F;else if(O.isSunLight){let W=t.get(O);if(W.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,Q=e.get(O);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=k;let Z=X.getViewportCount();for(let P=0;P<Z;P++)n.sunShadowMatrix[A+P]=X.getMatrix(P),n.sunShadowCascade[A+P]=X._cascadeData[P];A+=Z,g++}n.sun[d]=W,d++}else if(O.isDirectionalLight){let W=t.get(O);if(W.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,Q=e.get(O);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[x]=Q,n.directionalShadowMap[x]=k,n.directionalShadowMatrix[x]=O.shadow.matrix,M++}n.directional[x]=W,x++}else if(O.isSpotLight){let W=t.get(O);W.position.setFromMatrixPosition(O.matrixWorld),W.color.copy(G).multiplyScalar(F),W.distance=z,W.coneCos=Math.cos(O.angle),W.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),W.decay=O.decay,n.spot[v]=W;let X=O.shadow;if(O.map&&(n.spotLightMap[_]=O.map,_++,X.updateMatrices(O),O.castShadow&&E++),n.spotLightMatrix[v]=X.matrix,O.castShadow){let Q=e.get(O);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=k,f++}v++}else if(O.isRectAreaLight){let W=t.get(O);W.color.copy(G).multiplyScalar(F),W.halfWidth.set(O.width*.5,0,0),W.halfHeight.set(0,O.height*.5,0),n.rectArea[w]=W,w++}else if(O.isPointLight){let W=t.get(O);if(W.color.copy(O.color).multiplyScalar(O.intensity),W.distance=O.distance,W.decay=O.decay,O.castShadow){let X=O.shadow,Q=e.get(O);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[h]=Q,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=O.shadow.matrix,y++}n.point[h]=W,h++}else if(O.isHemisphereLight){let W=t.get(O);W.skyColor.copy(O.color).multiplyScalar(F),W.groundColor.copy(O.groundColor).multiplyScalar(F),n.hemi[b]=W,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=u;let S=n.hash;(S.sunLength!==d||S.directionalLength!==x||S.pointLength!==h||S.spotLength!==v||S.rectAreaLength!==w||S.hemiLength!==b||S.numSunShadows!==g||S.numDirectionalShadows!==M||S.numPointShadows!==y||S.numSpotShadows!==f||S.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=x,n.spot.length=v,n.rectArea.length=w,n.point.length=h,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,S.sunLength=d,S.directionalLength=x,S.pointLength=h,S.spotLength=v,S.rectAreaLength=w,S.hemiLength=b,S.numSunShadows=g,S.numDirectionalShadows=M,S.numPointShadows=y,S.numSpotShadows=f,S.numSpotMaps=_,n.version=Ov++)}function l(o,p){let m=0,u=0,d=0,g=0,A=0,x=0,h=p.matrixWorldInverse;for(let v=0,w=o.length;v<w;v++){let b=o[v];if(b.isSunLight){let M=n.sun[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(h),m++}else if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),u++}else if(b.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),g++}else if(b.isRectAreaLight){let M=n.rectArea[A];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),a.identity(),r.copy(b.matrixWorld),r.premultiply(h),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),A++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),d++}else if(b.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(h),x++}}}return{setup:c,setupView:l,state:n}}function yf(i){let t=new zv(i),e=[],n=[],s=[];function r(m){p.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function c(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function o(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:o,pushLight:a,pushShadow:c}}function Hv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),c;return a===void 0?(c=new yf(i),t.set(s,[c])):r>=a.length?(c=new yf(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Xv=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],_f=new ye,Dr=new st,nh=new st;function Yv(i,t,e){let n=new Zi,s=new le,r=new le,a=new Xt,c=new Ga,l=new Va,o={},p=e.maxTextureSize,m={[Bi]:Fe,[Fe]:Bi,[Be]:Be},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ce(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let h=this.type;this.render=function(y,f,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===yu&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let E=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ts),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=h!==this.type;O&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(F=>F.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,F=y.length;G<F;G++){let z=y[G],k=z.shadow;if(k===void 0){ee("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let W=k.getFrameExtents();s.multiply(W),r.copy(k.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/W.x),s.x=r.x*W.x,k.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/W.y),s.y=r.y*W.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Os){if(z.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new vn(s.x,s.y,{format:Ui,type:kn,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new mi(s.x,s.y,rn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ae,k.map.depthTexture.magFilter=Ae}else z.isPointLight?(k.map=new Br(s.x),k.map.depthTexture=new xr(s.x,On)):(k.map=new vn(s.x,s.y),k.map.depthTexture=new mi(s.x,s.y,On)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Jn,this.type===wr?(k.map.depthTexture.compareFunction=X?zc:kc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ae,k.map.depthTexture.magFilter=Ae);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,_);let Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let P=0;P<Q;P++){let R=k.getCamera(P);if(z.isPointLight){let N=k.camera,H=k.matrix,j=z.distance||N.far;j!==N.far&&(N.far=j,N.updateProjectionMatrix()),Dr.setFromMatrixPosition(z.matrixWorld),N.position.copy(Dr),nh.copy(N.position),nh.add(Wv[P]),N.up.copy(Xv[P]),N.lookAt(nh),N.updateMatrixWorld(),H.makeTranslation(-Dr.x,-Dr.y,-Dr.z),_f.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_f,N.coordinateSystem,N.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,P),i.clear();else{P===0&&(i.setRenderTarget(k.map),i.clear());let N=k.getViewport(P);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),U.viewport(a)}n=k.getFrustum(P),b(f,_,R,z,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Os&&v(k,_),k.needsUpdate=!1}h=this.type,x.needsUpdate=!1,i.setRenderTarget(E,S,I)};function v(y,f){let _=t.update(A);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new vn(s.x,s.y,{format:Ui,type:kn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,_,u,A,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,_,d,A,null)}function w(y,f,_,E){let S=null,I=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)S=I;else if(S=_.isPointLight===!0?l:c,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=S.uuid,O=f.uuid,G=o[U];G===void 0&&(G={},o[U]=G);let F=G[O];F===void 0&&(F=S.clone(),G[O]=F,f.addEventListener("dispose",M)),S=F}if(S.visible=f.visible,S.wireframe=f.wireframe,E===Os?S.side=f.shadowSide!==null?f.shadowSide:f.side:S.side=f.shadowSide!==null?f.shadowSide:m[f.side],S.alphaMap=f.alphaMap,S.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,S.map=f.map,S.clipShadows=f.clipShadows,S.clippingPlanes=f.clippingPlanes,S.clipIntersection=f.clipIntersection,S.displacementMap=f.displacementMap,S.displacementScale=f.displacementScale,S.displacementBias=f.displacementBias,S.wireframeLinewidth=f.wireframeLinewidth,S.linewidth=f.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=_}return S}function b(y,f,_,E,S,I){if(y.visible===!1)return;if(y.layers.test(S)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Os)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let G=t.update(y),F=y.material;if(Array.isArray(F)){let z=G.groups;for(let k=0,W=z.length;k<W;k++){let X=z[k],Q=F[X.materialIndex];if(Q&&Q.visible){let Z=w(y,Q,E,I);y.onBeforeShadow(i,y,f,_,G,Z,X),i.renderBufferDirect(_,null,G,Z,y,X),y.onAfterShadow(i,y,f,_,G,Z,X)}}}else if(F.visible){let z=w(y,F,E,I);y.onBeforeShadow(i,y,f,_,G,z,null),i.renderBufferDirect(_,null,G,z,y,null),y.onAfterShadow(i,y,f,_,G,z,null)}}let O=y.children;for(let G=0,F=O.length;G<F;G++)b(O[G],f,_,E,S,I)}function M(y){y.target.removeEventListener("dispose",M);for(let _ in o){let E=o[_],S=y.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function qv(i,t){function e(){let Y=!1,pt=new Xt,St=null,Rt=new Xt(0,0,0,0);return{setMask:function(It){St!==It&&!Y&&(i.colorMask(It,It,It,It),St=It)},setLocked:function(It){Y=It},setClear:function(It,Pt,Zt,yt,ne){ne===!0&&(It*=yt,Pt*=yt,Zt*=yt),pt.set(It,Pt,Zt,yt),Rt.equals(pt)===!1&&(i.clearColor(It,Pt,Zt,yt),Rt.copy(pt))},reset:function(){Y=!1,St=null,Rt.set(-1,0,0,0)}}}function n(){let Y=!1,pt=!1,St=null,Rt=null,It=null;return{setReversed:function(Pt){if(pt!==Pt){let Zt=t.get("EXT_clip_control");Pt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),pt=Pt;let yt=It;It=null,this.setClear(yt)}},getReversed:function(){return pt},setTest:function(Pt){Pt?$(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Pt){St!==Pt&&!Y&&(i.depthMask(Pt),St=Pt)},setFunc:function(Pt){if(pt&&(Pt=Qu[Pt]),Rt!==Pt){switch(Pt){case Sa:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Is:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Pt}},setLocked:function(Pt){Y=Pt},setClear:function(Pt){It!==Pt&&(It=Pt,pt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){Y=!1,St=null,Rt=null,It=null,pt=!1}}}function s(){let Y=!1,pt=null,St=null,Rt=null,It=null,Pt=null,Zt=null,yt=null,ne=null;return{setTest:function(Gt){Y||(Gt?$(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(Gt){pt!==Gt&&!Y&&(i.stencilMask(Gt),pt=Gt)},setFunc:function(Gt,Nt,Vt){(St!==Gt||Rt!==Nt||It!==Vt)&&(i.stencilFunc(Gt,Nt,Vt),St=Gt,Rt=Nt,It=Vt)},setOp:function(Gt,Nt,Vt){(Pt!==Gt||Zt!==Nt||yt!==Vt)&&(i.stencilOp(Gt,Nt,Vt),Pt=Gt,Zt=Nt,yt=Vt)},setLocked:function(Gt){Y=Gt},setClear:function(Gt){ne!==Gt&&(i.clearStencil(Gt),ne=Gt)},reset:function(){Y=!1,pt=null,St=null,Rt=null,It=null,Pt=null,Zt=null,yt=null,ne=null}}}let r=new e,a=new n,c=new s,l={},o=new WeakMap,p={},m={},u={},d=new WeakMap,g=[],A=null,x=!1,h=null,v=null,w=null,b=null,M=null,y=null,f=null,_=new ae(0,0,0),E=0,S=!1,I=null,U=null,O=null,G=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=W>=2);let Q=null,Z={},P=i.getParameter(i.SCISSOR_BOX),R=i.getParameter(i.VIEWPORT),N=new Xt().fromArray(P),H=new Xt().fromArray(R);function j(Y,pt,St,Rt){let It=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(Y,Pt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<St;Zt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(pt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Pt}let q={};q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),$(i.DEPTH_TEST),a.setFunc(Ls),ft(!1),Tt(mc),$(i.CULL_FACE),dt(ts);function $(Y){p[Y]!==!0&&(i.enable(Y),p[Y]=!0)}function D(Y){p[Y]!==!1&&(i.disable(Y),p[Y]=!1)}function at(Y,pt){return Y===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[Y]===pt?!1:(i.bindFramebuffer(Y,pt),u[Y]=pt,!0)}function et(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),u[Y]||null}function V(Y,pt){let St=g,Rt=!1;if(Y){St=d.get(pt),St===void 0&&(St=[],d.set(pt,St));let It=Y.textures;if(St.length!==It.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Zt=It.length;Pt<Zt;Pt++)St[Pt]=i.COLOR_ATTACHMENT0+Pt;St.length=It.length,Rt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(St)}function rt(Y){return A!==Y?(i.useProgram(Y),A=Y,!0):!1}let J={[es]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};J[bu]=i.MIN,J[wu]=i.MAX;let it={[so]:i.ZERO,[ro]:i.ONE,[Au]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Cu]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[ao]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[oo]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(Y,pt,St,Rt,It,Pt,Zt,yt,ne,Gt){if(Y===ts){x===!0&&(D(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),Y!==io){if(Y!==h||Gt!==S){if((v!==es||M!==es)&&(i.blendEquation(i.FUNC_ADD),v=es,M=es),Gt)switch(Y){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",Y);break}w=null,b=null,y=null,f=null,_.set(0,0,0),E=0,h=Y,S=Gt}return}It=It||pt,Pt=Pt||St,Zt=Zt||Rt,(pt!==v||It!==M)&&(i.blendEquationSeparate(J[pt],J[It]),v=pt,M=It),(St!==w||Rt!==b||Pt!==y||Zt!==f)&&(i.blendFuncSeparate(it[St],it[Rt],it[Pt],it[Zt]),w=St,b=Rt,y=Pt,f=Zt),(yt.equals(_)===!1||ne!==E)&&(i.blendColor(yt.r,yt.g,yt.b,ne),_.copy(yt),E=ne),h=Y,S=!1}function vt(Y,pt){Y.side===Be?D(i.CULL_FACE):$(i.CULL_FACE);let St=Y.side===Fe;pt&&(St=!St),ft(St),Y.blending===ks&&Y.transparent===!1?dt(ts):dt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Rt=Y.stencilWrite;c.setTest(Rt),Rt&&(c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),wt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Y){I!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),I=Y)}function Tt(Y){Y!==vu?($(i.CULL_FACE),Y!==U&&(Y===mc?i.cullFace(i.BACK):Y===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),U=Y}function bt(Y){Y!==O&&(k&&i.lineWidth(Y),O=Y)}function wt(Y,pt,St){Y?($(i.POLYGON_OFFSET_FILL),(G!==pt||F!==St)&&(G=pt,F=St,a.getReversed()&&(pt=-pt,St=-St),i.polygonOffset(pt,St))):D(i.POLYGON_OFFSET_FILL)}function tt(Y){Y?$(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function At(Y){Y===void 0&&(Y=i.TEXTURE0+z-1),Q!==Y&&(i.activeTexture(Y),Q=Y)}function L(Y,pt,St){St===void 0&&(Q===null?St=i.TEXTURE0+z-1:St=Q);let Rt=Z[St];Rt===void 0&&(Rt={type:void 0,texture:void 0},Z[St]=Rt),(Rt.type!==Y||Rt.texture!==pt)&&(Q!==St&&(i.activeTexture(St),Q=St),i.bindTexture(Y,pt||q[Y]),Rt.type=Y,Rt.texture=pt)}function ct(){let Y=Z[Q];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(Y){te("WebGLState:",Y)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(Y){te("WebGLState:",Y)}}function xt(){try{i.texSubImage2D(...arguments)}catch(Y){te("WebGLState:",Y)}}function se(){try{i.texSubImage3D(...arguments)}catch(Y){te("WebGLState:",Y)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){te("WebGLState:",Y)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){te("WebGLState:",Y)}}function B(){try{i.texStorage2D(...arguments)}catch(Y){te("WebGLState:",Y)}}function T(){try{i.texStorage3D(...arguments)}catch(Y){te("WebGLState:",Y)}}function nt(){try{i.texImage2D(...arguments)}catch(Y){te("WebGLState:",Y)}}function _t(){try{i.texImage3D(...arguments)}catch(Y){te("WebGLState:",Y)}}function gt(Y){return m[Y]!==void 0?m[Y]:i.getParameter(Y)}function Ct(Y,pt){m[Y]!==pt&&(i.pixelStorei(Y,pt),m[Y]=pt)}function Mt(Y){N.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),N.copy(Y))}function ht(Y){H.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function mt(Y,pt){let St=o.get(pt);St===void 0&&(St=new WeakMap,o.set(pt,St));let Rt=St.get(Y);Rt===void 0&&(Rt=i.getUniformBlockIndex(pt,Y.name),i.uniformBlockBinding(pt,Rt,Rt),St.set(Y,Rt))}function Lt(Y,pt,St){let It=o.get(pt).get(Y);l[It]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,St),l[It]=St)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},Q=null,Z={},u={},l={},d=new WeakMap,g=[],A=null,x=!1,h=null,v=null,w=null,b=null,M=null,y=null,f=null,_=new ae(0,0,0),E=0,S=!1,I=null,U=null,O=null,G=null,F=null,N.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:$,disable:D,bindFramebuffer:at,getBoundFramebuffer:et,drawBuffers:V,useProgram:rt,setBlending:dt,setMaterial:vt,setFlipSided:ft,setCullFace:Tt,setLineWidth:bt,setPolygonOffset:wt,setScissorTest:tt,activeTexture:At,bindTexture:L,unbindTexture:ct,compressedTexImage2D:Et,compressedTexImage3D:Bt,texImage2D:nt,texImage3D:_t,pixelStorei:Ct,getParameter:gt,updateUBOMapping:mt,uniformBlockBinding:Lt,texStorage2D:B,texStorage3D:T,texSubImage2D:xt,texSubImage3D:se,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ot,scissor:Mt,viewport:ht,reset:Ut}}function Qv(i,t,e,n,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new le,p=new WeakMap,m=new Set,u,d=new WeakMap,g=new Set,A=new FinalizationRegistry(B=>g.delete(B)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(B,T){return x?new OffscreenCanvas(B,T):cr("canvas")}function v(B,T,nt){let _t=1,gt=Ot(B);if((gt.width>nt||gt.height>nt)&&(_t=nt/Math.max(gt.width,gt.height)),_t<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ct=Math.floor(_t*gt.width),Mt=Math.floor(_t*gt.height);u===void 0&&(u=h(Ct,Mt));let ht=T?h(Ct,Mt):u;return ht.width=Ct,ht.height=Mt,ht.getContext("2d").drawImage(B,0,0,Ct,Mt),ee("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Ct+"x"+Mt+")."),ht}else return"data"in B&&ee("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),B;return B}function w(B){return B.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,T,nt,_t,gt,Ct=!1){if(B!==null){if(i[B]!==void 0)return i[B];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Mt;_t&&(Mt=t.get("EXT_texture_norm16"),Mt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===i.RED&&(nt===i.FLOAT&&(ht=i.R32F),nt===i.HALF_FLOAT&&(ht=i.R16F),nt===i.UNSIGNED_BYTE&&(ht=i.R8),nt===i.UNSIGNED_SHORT&&Mt&&(ht=Mt.R16_EXT),nt===i.SHORT&&Mt&&(ht=Mt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ht=i.R8UI),nt===i.UNSIGNED_SHORT&&(ht=i.R16UI),nt===i.UNSIGNED_INT&&(ht=i.R32UI),nt===i.BYTE&&(ht=i.R8I),nt===i.SHORT&&(ht=i.R16I),nt===i.INT&&(ht=i.R32I)),T===i.RG&&(nt===i.FLOAT&&(ht=i.RG32F),nt===i.HALF_FLOAT&&(ht=i.RG16F),nt===i.UNSIGNED_BYTE&&(ht=i.RG8),nt===i.UNSIGNED_SHORT&&Mt&&(ht=Mt.RG16_EXT),nt===i.SHORT&&Mt&&(ht=Mt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ht=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ht=i.RG16UI),nt===i.UNSIGNED_INT&&(ht=i.RG32UI),nt===i.BYTE&&(ht=i.RG8I),nt===i.SHORT&&(ht=i.RG16I),nt===i.INT&&(ht=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),nt===i.UNSIGNED_INT&&(ht=i.RGB32UI),nt===i.BYTE&&(ht=i.RGB8I),nt===i.SHORT&&(ht=i.RGB16I),nt===i.INT&&(ht=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ht=i.RGBA32UI),nt===i.BYTE&&(ht=i.RGBA8I),nt===i.SHORT&&(ht=i.RGBA16I),nt===i.INT&&(ht=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&Mt&&(ht=Mt.RGB16_EXT),nt===i.SHORT&&Mt&&(ht=Mt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),T===i.RGBA){let mt=Ct?or:fe.getTransfer(gt);nt===i.FLOAT&&(ht=i.RGBA32F),nt===i.HALF_FLOAT&&(ht=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ht=mt===xe?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Mt&&(ht=Mt.RGBA16_EXT),nt===i.SHORT&&Mt&&(ht=Mt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function f(B,T){let nt;return B?T===null||T===On||T===ns?nt=i.DEPTH24_STENCIL8:T===rn?nt=i.DEPTH32F_STENCIL8:T===zs&&(nt=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===On||T===ns?nt=i.DEPTH_COMPONENT24:T===rn?nt=i.DEPTH_COMPONENT32F:T===zs&&(nt=i.DEPTH_COMPONENT16),nt}function _(B,T){return w(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ae&&B.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function E(B){let T=new WeakRef(B);n.get(B).__ref=T,g.add(T),A.register(B,T,T)}function S(B){let T=n.get(B).__ref;T!==void 0&&(g.delete(T),A.unregister(T))}function I(B){O(B.target)}function U(B){G(B.target)}function O(B){B.removeEventListener("dispose",I),S(B),z(B),B.isVideoTexture&&p.delete(B),B.isHTMLTexture&&m.delete(B)}function G(B){B.removeEventListener("dispose",U),S(B),W(B)}function F(){for(let B of g){let T=B.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):O(T))}g.clear(),m.clear()}function z(B){let T=n.get(B);if(T.__webglInit===void 0)return;let nt=B.source,_t=d.get(nt);if(_t){let gt=_t[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(B),Object.keys(_t).length===0&&d.delete(nt)}n.remove(B)}function k(B){let T=n.get(B);i.deleteTexture(T.__webglTexture);let nt=B.source,_t=d.get(nt);delete _t[T.__cacheKey],a.memory.textures--}function W(B){let T=n.get(B);T.__depthDisposeCallback&&T.__depthDisposeCallback();let nt=B.depthTexture;if(nt&&nt.renderTarget===B&&O(nt),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Ct=0;Ct<T.__webglFramebuffer[gt].length;Ct++)i.deleteFramebuffer(T.__webglFramebuffer[gt][Ct]);else i.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[gt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=B.textures;for(let gt=0,Ct=_t.length;gt<Ct;gt++){let Mt=n.get(_t[gt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(_t[gt])}n.remove(B)}let X=0;function Q(){X=0}function Z(){return X}function P(B){X=B}function R(){let B=X;return B>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,B}function N(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.mipmapsAutoUpdate),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function H(B,T){let nt=n.get(B);if(B.isVideoTexture&&se(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&nt.__version!==B.version){let _t=B.image;if(_t===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(nt,B,T);return}}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function j(B,T){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){dt(nt,B,T);return}else B.isExternalTexture&&(nt.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function q(B,T){let nt=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){dt(nt,B,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function $(B,T){let nt=n.get(B);if(B.version>0&&nt.__version!==B.version){vt(nt,B,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}let D={[Ia]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},at={[Ae]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},et={[ku]:i.NEVER,[Hc]:i.ALWAYS,[zu]:i.LESS,[kc]:i.LEQUAL,[Hu]:i.EQUAL,[zc]:i.GEQUAL,[Gu]:i.GREATER,[Vu]:i.NOTEQUAL};function V(B,T){let nt=T.magFilter,_t=T.minFilter;if(T.type===rn&&T.format!==Jn&&T.format!==$n&&t.has("OES_texture_float_linear")===!1&&((nt!==Ae||_t!==Ae&&_t!==lo)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=Ae,_t=_t!==Ae&&_t!==en&&T.mipmaps.length>0?lo:Ae),i.texParameteri(B,i.TEXTURE_WRAP_S,D[T.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,D[T.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,D[T.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,at[nt]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,at[_t]),T.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ae||T.minFilter!==Lc&&T.minFilter!==vi||T.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(B,T){let nt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",I),E(T));let _t=T.source,gt=d.get(_t);gt===void 0&&(gt={},d.set(_t,gt));let Ct=N(T);if(Ct!==B.__cacheKey){gt[Ct]===void 0&&(gt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),gt[Ct].usedTimes++;let Mt=gt[B.__cacheKey];Mt!==void 0&&(gt[B.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(T)),B.__cacheKey=Ct,B.__webglTexture=gt[Ct].texture}return nt}function J(B,T,nt){return Math.floor(Math.floor(B/nt)/T)}function it(B,T,nt,_t){let Ct=B.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,_t,T.data);else{Ct.sort((Ut,Y)=>Ut.start-Y.start);let Mt=0;for(let Ut=1;Ut<Ct.length;Ut++){let Y=Ct[Mt],pt=Ct[Ut],St=Y.start+Y.count,Rt=J(pt.start,T.width,4),It=J(Y.start,T.width,4);pt.start<=St+1&&Rt===It&&J(pt.start+pt.count-1,T.width,4)===Rt?Y.count=Math.max(Y.count,pt.start+pt.count-Y.start):(++Mt,Ct[Mt]=pt)}Ct.length=Mt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ut=0,Y=Ct.length;Ut<Y;Ut++){let pt=Ct[Ut],St=Math.floor(pt.start/4),Rt=Math.ceil(pt.count/4),It=St%T.width,Pt=Math.floor(St/T.width),Zt=Rt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,It,Pt,Zt,yt,nt,_t,T.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function dt(B,T,nt){let _t=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=i.TEXTURE_3D);let gt=rt(B,T),Ct=T.source;e.bindTexture(_t,B.__webglTexture,i.TEXTURE0+nt);let Mt=n.get(Ct);if(Ct.version!==Mt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let yt=fe.getPrimaries(fe.workingColorSpace),ne=T.colorSpace===zn?null:fe.getPrimaries(T.colorSpace),Gt=T.colorSpace===zn||yt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=v(T.image,!1,s.maxTextureSize);mt=Ht(T,mt);let Lt=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),Y=y(T.internalFormat,Lt,Ut,T.normalized,T.colorSpace,T.isVideoTexture);V(_t,T);let pt,St=T.mipmaps,Rt=T.isVideoTexture!==!0,It=Mt.__version===void 0||gt===!0,Pt=Ct.dataReady,Zt=_(T,mt);if(T.isDepthTexture)Y=f(T.format===$n,T.type),It&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,Y,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Y,mt.width,mt.height,0,Lt,Ut,null));else if(T.isDataTexture)if(St.length>0){Rt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,St[0].width,St[0].height);for(let yt=0,ne=St.length;yt<ne;yt++)pt=St[yt],Rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,Lt,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,yt,Y,pt.width,pt.height,0,Lt,Ut,pt.data);T.generateMipmaps=!1}else Rt?(It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,mt.width,mt.height),Pt&&it(T,mt,Lt,Ut)):e.texImage2D(i.TEXTURE_2D,0,Y,mt.width,mt.height,0,Lt,Ut,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Rt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Y,St[0].width,St[0].height,mt.depth);for(let yt=0,ne=St.length;yt<ne;yt++)if(pt=St[yt],T.format!==Mn)if(Lt!==null)if(Rt){if(Pt)if(T.layerUpdates.size>0){let Gt=jc(pt.width,pt.height,T.format,T.type);for(let Nt of T.layerUpdates){let Vt=pt.data.subarray(Nt*Gt/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Gt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Nt,pt.width,pt.height,1,Lt,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,mt.depth,Lt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Y,pt.width,pt.height,mt.depth,0,pt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,pt.width,pt.height,mt.depth,Lt,Ut,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Y,pt.width,pt.height,mt.depth,0,Lt,Ut,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Rt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,St[0].width,St[0].height);for(let yt=0,ne=St.length;yt<ne;yt++)pt=St[yt],T.format!==Mn?Lt!==null?Rt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,Lt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Y,pt.width,pt.height,0,pt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt.width,pt.height,Lt,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,yt,Y,pt.width,pt.height,0,Lt,Ut,pt.data)}else if(T.isDataArrayTexture)if(Rt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Y,mt.width,mt.height,mt.depth),Pt)if(T.layerUpdates.size>0){let yt=jc(mt.width,mt.height,T.format,T.type);for(let ne of T.layerUpdates){let Gt=mt.data.subarray(ne*yt/mt.data.BYTES_PER_ELEMENT,(ne+1)*yt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,mt.width,mt.height,1,Lt,Ut,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Ut,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,mt.width,mt.height,mt.depth,0,Lt,Ut,mt.data);else if(T.isData3DTexture)Rt?(It&&e.texStorage3D(i.TEXTURE_3D,Zt,Y,mt.width,mt.height,mt.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Ut,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Y,mt.width,mt.height,mt.depth,0,Lt,Ut,mt.data);else if(T.isFramebufferTexture){if(It)if(Rt)e.texStorage2D(i.TEXTURE_2D,Zt,Y,mt.width,mt.height);else{let yt=mt.width,ne=mt.height;for(let Gt=0;Gt<Zt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,Y,yt,ne,0,Lt,Ut,null),yt>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==yt){yt.appendChild(mt),m.add(T),yt.onpaint=Vt=>{let ue=Vt.changedElements;for(let Ge of m)ue.includes(Ge.image)&&(Ge.needsUpdate=!0)},yt.requestPaint();return}let ne;try{ne=yt.getElementImageDefaultSize(mt)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;yt.requestPaint();return}let Gt=Math.ceil(ne.width),Nt=Math.ceil(ne.height);if(Gt===0||Nt===0)return;(It||B.__width!==Gt||B.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Gt,B.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Gt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Rt&&It){let yt=Ot(St[0]);e.texStorage2D(i.TEXTURE_2D,Zt,Y,yt.width,yt.height)}for(let yt=0,ne=St.length;yt<ne;yt++)pt=St[yt],Rt?Pt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Lt,Ut,pt):e.texImage2D(i.TEXTURE_2D,yt,Y,Lt,Ut,pt);T.generateMipmaps=!1}else if(Rt){if(It){let yt=Ot(mt);e.texStorage2D(i.TEXTURE_2D,Zt,Y,yt.width,yt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Ut,mt)}else e.texImage2D(i.TEXTURE_2D,0,Y,Lt,Ut,mt);w(T)&&T.mipmapsAutoUpdate===!0&&b(_t),Mt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function vt(B,T,nt){if(T.image.length!==6)return;let _t=rt(B,T),gt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+nt);let Ct=n.get(gt);if(gt.version!==Ct.__version||_t===!0){e.activeTexture(i.TEXTURE0+nt);let Mt=fe.getPrimaries(fe.workingColorSpace),ht=T.colorSpace===zn?null:fe.getPrimaries(T.colorSpace),mt=T.colorSpace===zn||Mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ut=T.image[0]&&T.image[0].isDataTexture,Y=[];for(let Nt=0;Nt<6;Nt++)!Lt&&!Ut?Y[Nt]=v(T.image[Nt],!0,s.maxCubemapSize):Y[Nt]=Ut?T.image[Nt].image:T.image[Nt],Y[Nt]=Ht(T,Y[Nt]);let pt=Y[0],St=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),It=y(T.internalFormat,St,Rt,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,Zt=Ct.__version===void 0||_t===!0,yt=gt.dataReady,ne=_(T,pt);V(i.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(It=f(T.format===$n,T.type),Zt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,pt.width,pt.height,0,St,Rt,null)}else if(Lt){Pt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,It,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Gt=Y[Nt].mipmaps;for(let Vt=0;Vt<Gt.length;Vt++){let ue=Gt[Vt];T.format!==Mn?St!==null?Pt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ue.width,ue.height,St,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,It,ue.width,ue.height,0,ue.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ue.width,ue.height,St,Rt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,It,ue.width,ue.height,0,St,Rt,ue.data)}}}else{if(Gt=T.mipmaps,Pt&&Zt){Gt.length>0&&ne++;let Nt=Ot(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ut){Pt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Y[Nt].width,Y[Nt].height,St,Rt,Y[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,Y[Nt].width,Y[Nt].height,0,St,Rt,Y[Nt].data);for(let Vt=0;Vt<Gt.length;Vt++){let Ge=Gt[Vt].image[Nt].image;Pt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,Ge.width,Ge.height,St,Rt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,It,Ge.width,Ge.height,0,St,Rt,Ge.data)}}else{Pt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,St,Rt,Y[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,St,Rt,Y[Nt]);for(let Vt=0;Vt<Gt.length;Vt++){let ue=Gt[Vt];Pt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,St,Rt,ue.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,It,St,Rt,ue.image[Nt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Ct.__version=gt.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function ft(B,T,nt,_t,gt,Ct){let Mt=r.convert(nt.format,nt.colorSpace),ht=r.convert(nt.type),mt=y(nt.internalFormat,Mt,ht,nt.normalized,nt.colorSpace),Lt=n.get(T),Ut=n.get(nt);if(Ut.__renderTarget=T,!Lt.__hasExternalTextures){let Y=Math.max(1,T.width>>Ct),pt=Math.max(1,T.height>>Ct);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Ct,mt,Y,pt,T.depth,0,Mt,ht,null):e.texImage2D(gt,Ct,mt,Y,pt,0,Mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),xt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,gt,Ut.__webglTexture,0,Bt(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,gt,Ut.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(B,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,B),T.depthBuffer){let _t=T.depthTexture,gt=_t&&_t.isDepthTexture?_t.type:null,Ct=f(T.stencilBuffer,gt),Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(T),Ct,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(T),Ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,B)}else{let _t=T.textures;for(let gt=0;gt<_t.length;gt++){let Ct=_t[gt],Mt=r.convert(Ct.format,Ct.colorSpace),ht=r.convert(Ct.type),mt=y(Ct.internalFormat,Mt,ht,Ct.normalized,Ct.colorSpace);xt(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(T),mt,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(T),mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(B,T,nt){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(T.depthTexture);gt.__renderTarget=T;let Ct=_t?T.depthTexture.image[0]:T.depthTexture.image;(!gt.__webglTexture||Ct.width!==T.width||Ct.height!==T.height)&&(Ct.width=T.width,Ct.height=T.height,T.depthTexture.needsUpdate=!0),_t?$(T.depthTexture,0):H(T.depthTexture,0);let Mt=gt.__webglTexture,ht=Bt(T),mt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Lt=T.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Jn)xt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,mt,Mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,mt,Mt,0);else if(T.depthTexture.format===$n)xt(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,mt,Mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,mt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(B){let T=n.get(B),nt=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let _t=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",gt)};_t.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=_t}if(B.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let _t=0;_t<6;_t++)bt(T.__webglFramebuffer[_t],B,_t);else B.texture.mipmaps.length>0?bt(T.__webglFramebuffer[0],B,0):bt(T.__webglFramebuffer,B,0);else if(nt){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=i.createRenderbuffer(),Tt(T.__webglDepthbuffer[_t],B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Tt(T.__webglDepthbuffer,B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(B,T,nt){let _t=n.get(B);T!==void 0&&ft(_t.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&wt(B)}function At(B){let T=B.texture,nt=n.get(B),_t=n.get(T);B.addEventListener("dispose",U),E(B);let gt=B.textures,Ct=B.isWebGLCubeRenderTarget===!0,Mt=gt.length>1;if(Mt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=T.version,a.memory.textures++),Ct){nt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){nt.__webglFramebuffer[ht]=[];for(let mt=0;mt<T.mipmaps.length;mt++)nt.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else nt.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)nt.__webglFramebuffer[ht]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ht=0,mt=gt.length;ht<mt;ht++){let Lt=n.get(gt[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&xt(B)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let mt=gt[ht];nt.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[ht]);let Lt=r.convert(mt.format,mt.colorSpace),Ut=r.convert(mt.type),Y=y(mt.internalFormat,Lt,Ut,mt.normalized,mt.colorSpace,B.isXRRenderTarget===!0),pt=Bt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Y,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,nt.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(nt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),V(i.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ft(nt.__webglFramebuffer[ht][mt],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else ft(nt.__webglFramebuffer[ht],B,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);w(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let ht=0,mt=gt.length;ht<mt;ht++){let Lt=gt[ht],Ut=n.get(Lt),Y=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Y=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Ut.__webglTexture),V(Y,Lt),ft(nt.__webglFramebuffer,B,Lt,i.COLOR_ATTACHMENT0+ht,Y,0),w(Lt)&&b(Y)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ht=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,_t.__webglTexture),V(ht,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ft(nt.__webglFramebuffer[mt],B,T,i.COLOR_ATTACHMENT0,ht,mt);else ft(nt.__webglFramebuffer,B,T,i.COLOR_ATTACHMENT0,ht,0);w(T)?b(ht):T.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&wt(B)}function L(B){let T=B.textures;for(let nt=0,_t=T.length;nt<_t;nt++){let gt=T[nt];if(w(gt)&&gt.mipmapsAutoUpdate===!0){let Ct=M(B),Mt=n.get(gt).__webglTexture;e.bindTexture(Ct,Mt),b(Ct),e.unbindTexture()}}}let ct=[];function Et(B){if(B.samples>0){if(xt(B)===!1){let T=B.textures,nt=B.width,_t=B.height,gt=i.COLOR_BUFFER_BIT,Ct=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(B),ht=T.length>1;if(ht)for(let Lt=0;Lt<T.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Lt=0;Lt<T.length;Lt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Lt]);let Ut=n.get(T[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,gt,i.NEAREST),l===!0&&(ct.length=0,ct.push(i.COLOR_ATTACHMENT0+Lt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&ct.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<T.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Lt]);let Ut=n.get(T[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let T=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Bt(B){return Math.min(s.maxSamples,B.samples)}function xt(B){let T=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function se(B){let T=a.render.frame;p.get(B)!==T&&(p.set(B,T),B.update())}function Ht(B,T){let nt=B.colorSpace,_t=B.format,gt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||nt!==ar&&nt!==zn&&(fe.getTransfer(nt)===xe?(_t!==Mn||gt!==_n)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",nt)),T}function Ot(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(o.width=B.naturalWidth||B.width,o.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(o.width=B.displayWidth,o.height=B.displayHeight):(o.width=B.width,o.height=B.height),o}this.allocateTextureUnit=R,this.resetTextureUnits=Q,this.getTextureUnits=Z,this.setTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=j,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=tt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=xt,this.dispose=F}function jv(i,t){function e(n,s=zn){let r,a=fe.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Pc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Tr||n===Er||n===Cr||n===Rr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===Mo||n===bo||n===wo||n===Ao||n===Lr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===Mo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===Eo||n===Co||n===Ro||n===Lo||n===Io||n===Po||n===Do||n===Fo||n===Bo||n===No||n===Uo||n===Oo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Ho||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Wo||n===Ir||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:Jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,c="local-floor",l=1,o=null,p=null,m=null,u=null,d=null,g=null,A=typeof XRWebGLBinding<"u",x=new hh,h={},v=e.getContextAttributes(),w=null,b=null,M=[],y=[],f=new le,_=null,E=null,S=new tn;S.viewport=new Xt;let I=new tn;I.viewport=new Xt;let U=[S,I],O=new eo,G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=M[N];return H===void 0&&(H=new Fs,M[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=M[N];return H===void 0&&(H=new Fs,M[N]=H),H.getGripSpace()},this.getHand=function(N){let H=M[N];return H===void 0&&(H=new Fs,M[N]=H),H.getHandSpace()};function z(N){let H=y.indexOf(N.inputSource);if(H===-1)return;let j=M[H];j!==void 0&&(j.update(N.inputSource,N.frame,o||a),j.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let N=0;N<M.length;N++){let H=y[N];H!==null&&(y[N]=null,M[N].disconnect(H))}G=null,F=null,x.reset();for(let N in h)delete h[N];if(t.setRenderTarget(w),d=null,u=null,m=null,s=null,b=null,R.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(f.width,f.height,!1),E!==null){let N=E.camera;N.fov=E.fov,N.zoom=E.zoom,N.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){c=N,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(N){o=N},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(f),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,q=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?$n:Jn,q=v.stencil?ns:On);let D={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(D),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new vn(u.textureWidth,u.textureHeight,{format:Mn,type:_n,depthTexture:new mi(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),o=null,a=await s.requestReferenceSpace(c),R.setContext(s),R.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(N){for(let H=0;H<N.removed.length;H++){let j=N.removed[H],q=y.indexOf(j);q>=0&&(y[q]=null,M[q].disconnect(j))}for(let H=0;H<N.added.length;H++){let j=N.added[H],q=y.indexOf(j);if(q===-1){for(let D=0;D<M.length;D++)if(D>=y.length){y.push(j),q=D;break}else if(y[D]===null){y[D]=j,q=D;break}if(q===-1)break}let $=M[q];$&&$.connect(j)}}function X(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let H=N.near,j=N.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(j=x.depthFar)),O.near=I.near=S.near=H,O.far=I.far=S.far=j,(G!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,F=O.far),O.layers.mask=N.layers.mask|6,S.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let q=N.parent,$=O.cameras;X(O,q);for(let D=0;D<$.length;D++)X($[D],q);O.projectionMatrix.copy(S.projectionMatrix),O.projectionMatrixInverse.copy(S.projectionMatrixInverse),E===null&&N.isPerspectiveCamera&&(E={camera:N,fov:N.fov,zoom:N.zoom}),Q(N,O,q)};function Q(N,H,j){j===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Fa*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(N){return h[N]};let Z=null;function P(N,H){if(p=H.getViewerPose(o||a),g=H,p!==null){let j=p.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let q=!1;j.length!==O.cameras.length&&(O.cameras.length=0,q=!0);for(let et=0;et<j.length;et++){let V=j[et],rt=null;if(d!==null)rt=d.getViewport(V);else{let it=m.getViewSubImage(u,V);rt=it.viewport,et===0&&(t.setRenderTargetTextures(b,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(b))}let J=U[et];J===void 0&&(J=new tn,J.layers.enable(et),J.viewport=new Xt,U[et]=J),J.matrix.fromArray(V.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(V.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(rt.x,rt.y,rt.width,rt.height),et===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),q===!0&&O.cameras.push(J)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=n.getBinding();let et=m.getDepthInformation(j[0]);et&&et.isValid&&et.texture&&x.init(et,s.renderState)}if($&&$.includes("camera-access")&&A){t.state.unbindTexture(),m=n.getBinding();for(let et=0;et<j.length;et++){let V=j[et].camera;if(V){let rt=h[V];rt||(rt=new yr,h[V]=rt);let J=m.getCameraImage(V);rt.sourceTexture=J}}}}for(let j=0;j<M.length;j++){let q=y[j],$=M[j];q!==null&&$!==void 0&&$.update(q,H,o||a)}Z&&Z(N,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let R=new Mf;R.setAnimationLoop(P),this.setAnimationLoop=function(N){Z=N},this.dispose=function(){}}},Zv=new ye,If=new ie;If.set(-1,0,0,0,1,0,0,0,1);function $v(i,t){function e(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function n(x,h){h.color.getRGB(x.fogColor.value,Yc(i)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,v,w,b){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),m(x,h)):h.isMeshPhongMaterial?(r(x,h),p(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&d(x,h,b)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),A(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&c(x,h)):h.isPointsMaterial?l(x,h,v,w):h.isSpriteMaterial?o(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,e(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,e(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Fe&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,e(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Fe&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,e(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,e(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let v=t.get(h),w=v.envMap,b=v.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(If),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,e(h.map,x.mapTransform))}function c(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,v,w){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*v,x.scale.value=w*.5,h.map&&(x.map.value=h.map,e(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function o(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,e(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function p(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function m(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function d(x,h,v){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fe&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function A(x,h){let v=t.get(h).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={};function a(v,w){let b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function c(v,w){let b=s[v.id];b===void 0&&(g(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",x));let M=w.program;n.updateUBOMapping(v,M);let y=t.render.frame;r[v.id]!==y&&(o(v),r[v.id]=y)}function l(v){let w=i.createBuffer(),b=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function o(v){let w=s[v.id],b=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,f=b.length;y<f;y++){let _=b[y];if(Array.isArray(_))for(let E=0,S=_.length;E<S;E++)p(_[E],y,E,M);else p(_,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,w,b,M){if(u(v,w,b,M)===!0){let y=v.__offset,f=v.value;if(Array.isArray(f)){let _=0;for(let E=0;E<f.length;E++){let S=f[E],I=A(S,!0);m(S,v.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function m(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function u(v,w,b,M){let y=v.value,f=w+"_"+b;if(Array.isArray(y)){M[f]===void 0&&(M[f]=[]);let _=M[f],E=!1;for(let S=0;S<y.length;S++)d(y[S],_,S)===!0&&(E=!0);return E}return d(y,M,f)}function d(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let M=w[b];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let w=v.uniforms,b=0,M=16;for(let f=0,_=w.length;f<_;f++){let E=Array.isArray(w[f])?w[f]:[w[f]];for(let S=0,I=E.length;S<I;S++){let U=E[S],O=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(w[f])||Array.isArray(U.value),F=b;for(let k=0,W=O.length;k<W;k++){let X=O[k],Q=A(X,G),Z=b%M,P=Z%Q.boundary,R=Z+P;b+=P,R!==0&&M-R<Q.storage&&(b+=M-R),k===0&&(F=b),b+=Q.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((b-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let y=b%M;return y>0&&(b+=M-y),v.__size=b,v.__cache={},this}function A(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(v){let w=v.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:h}}var ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function nx(){return ti===null&&(ti=new Ii(ex,16,16,Ui,kn),ti.name="DFG_LUT",ti.minFilter=en,ti.magFilter=en,ti.wrapS=Qn,ti.wrapT=Qn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Zo=class{constructor(t={}){let{canvas:e=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let A=d,x=new Set([mo,po,fo]),h=new Set([_n,On,zs,ns,ho,uo]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,f=[],_=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,U=null,O=null,G=null,F=null;this._outputColorSpace=$e;let z=0,k=0,W=null,X=-1,Q=null,Z=new Xt,P=new Xt,R=null,N=new ae(0),H=0,j=e.width,q=e.height,$=1,D=null,at=null,et=new Xt(0,0,j,q),V=new Xt(0,0,j,q),rt=!1,J=new Zi,it=new za,dt=!1,vt=!1,ft=new ye,Tt=new st,bt=new Xt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function At(){return W===null?$:1}let L=n;function ct(C,K){return e.getContext(C,K)}let Et,Bt,xt,se,Ht,Ot,B,T,nt,_t,gt,Ct,Mt,ht,mt,Lt,Ut,Y,pt,St,Rt,It,Pt;try{let C={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),L===null){let K="webgl2";if(L=ct(K,C),L===null)throw ct(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),te("WebGLRenderer: "+C.message),C}function Zt(){Et=new d1(L),Et.init(),Rt=new jv(L,Et),Bt=new n1(L,Et,t,Rt),xt=new qv(L,Et),Bt.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),O=L.createFramebuffer(),G=L.createFramebuffer(),F=L.createFramebuffer(),se=new g1(L),Ht=new Dv,Ot=new Qv(L,Et,xt,Ht,Bt,Rt,se),B=new f1(S),T=new mp(L),It=new t1(L,T),nt=new p1(L,T,se,It),_t=new x1(L,nt,T,It,se),Y=new v1(L,Bt,Ot),mt=new i1(Ht),gt=new Pv(S,B,Et,Bt,It,mt),Ct=new $v(S,Ht),Mt=new Bv,ht=new Hv(Et),Ut=new $g(S,B,xt,_t,g,l),Lt=new Yv(S,_t,Bt),Pt=new tx(L,se,Bt,xt),pt=new e1(L,Et,se),St=new m1(L,Et,se),se.programs=gt.programs,S.capabilities=Bt,S.extensions=Et,S.properties=Ht,S.renderLists=Mt,S.shadowMap=Lt,S.state=xt,S.info=se}A!==_n&&(E=new _1(A,e.width,e.height,c,s,r));let yt=new uh(S,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C===void 0||C===$||($=C,this.setSize(j,q,!1))},this.getSize=function(C){return C.set(j,q)},this.setSize=function(C,K,ut=!0){if(yt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,q=K,e.width=Math.floor(C*$),e.height=Math.floor(K*$),ut===!0&&(e.style.width=C+"px",e.style.height=K+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(j*$,q*$).floor()},this.setDrawingBufferSize=function(C,K,ut){j=C,q=K,$=ut,e.width=Math.floor(C*ut),e.height=Math.floor(K*ut),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,K)},this.setEffects=function(C){if(A===_n){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let K=0;K<C.length;K++)if(C[K].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,K,ut,ot){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,K,ut,ot),xt.viewport(Z.copy(et).multiplyScalar(At()).round())},this.getScissor=function(C){return C.copy(V)},this.setScissor=function(C,K,ut,ot){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,K,ut,ot),xt.scissor(P.copy(V).multiplyScalar(At()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){xt.setScissorTest(rt=C)},this.setOpaqueSort=function(C){D=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,ut=!0){let ot=0;if(C){let lt=!1;if(W!==null){let Dt=W.texture.format;lt=x.has(Dt)}if(lt){let Dt=W.texture.type,Wt=h.has(Dt),Ft=Ut.getClearColor(),kt=Ut.getClearAlpha(),Kt=Ft.r,$t=Ft.g,re=Ft.b;Wt?(v[0]=Kt,v[1]=$t,v[2]=re,v[3]=kt,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=Kt,w[1]=$t,w[2]=re,w[3]=kt,L.clearBufferiv(L.COLOR,0,w))}else ot|=L.COLOR_BUFFER_BIT}K&&(ot|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ot|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&L.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),E!==null&&E.dispose(),Ut.dispose(),Mt.dispose(),ht.dispose(),Ot.dispose(),Ht.dispose(),B.dispose(),_t.dispose(),nt.dispose(),It.dispose(),Pt.dispose(),gt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",oi),yt.removeEventListener("sessionend",fs),Oe.stop()};function ne(C){C.preventDefault(),Wc("WebGLRenderer: Context Lost."),I=!0}function Gt(){Wc("WebGLRenderer: Context Restored."),I=!1;let C=se.autoReset,K=Lt.enabled,ut=Lt.autoUpdate,ot=Lt.needsUpdate,lt=Lt.type;Zt(),se.autoReset=C,Lt.enabled=K,Lt.autoUpdate=ut,Lt.needsUpdate=ot,Lt.type=lt}function Nt(C){te("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vt(C){let K=C.target;K.removeEventListener("dispose",Vt),ue(K)}function ue(C){Ge(C),Ht.remove(C)}function Ge(C){let K=Ht.get(C).programs;K!==void 0&&(K.forEach(function(ut){gt.releaseProgram(ut)}),(C.isShaderMaterial||C.isNodeMaterial)&&gt.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ut,ot,lt,Dt){K===null&&(K=wt);let Wt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Ft=tr(C,K,ut,ot,lt);xt.setMaterial(ot,Wt);let kt=ut.index,Kt=1;if(ot.wireframe===!0){if(kt=nt.getWireframeAttribute(ut),kt===void 0)return;Kt=2}let $t=ut.drawRange,re=ut.attributes.position,qt=$t.start*Kt,oe=($t.start+$t.count)*Kt;Dt!==null&&(qt=Math.max(qt,Dt.start*Kt),oe=Math.min(oe,(Dt.start+Dt.count)*Kt)),kt!==null?(qt=Math.max(qt,0),oe=Math.min(oe,kt.count)):re!=null&&(qt=Math.max(qt,0),oe=Math.min(oe,re.count));let Ee=oe-qt;if(Ee<0||Ee===1/0)return;It.setup(lt,ot,Ft,ut,kt);let ve,_e=pt;if(kt!==null&&(ve=T.get(kt),_e=St,_e.setIndex(ve)),lt.isMesh)ot.wireframe===!0?(xt.setLineWidth(ot.wireframeLinewidth*At()),_e.setMode(L.LINES)):_e.setMode(L.TRIANGLES);else if(lt.isLine){let Ye=ot.linewidth;Ye===void 0&&(Ye=1),xt.setLineWidth(Ye*At()),lt.isLineSegments?_e.setMode(L.LINES):lt.isLineLoop?_e.setMode(L.LINE_LOOP):_e.setMode(L.LINE_STRIP)}else lt.isPoints?_e.setMode(L.POINTS):lt.isSprite&&_e.setMode(L.TRIANGLES);if(lt.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))_e.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Ye=lt._multiDrawStarts,Qt=lt._multiDrawCounts,Ze=lt._multiDrawCount,ge=kt?T.get(kt).bytesPerElement:1,Wi=Ht.get(ot).currentProgram.getUniforms();for(let qe=0;qe<Ze;qe++)Wi.setValue(L,"_gl_DrawID",qe),_e.render(Ye[qe]/ge,Qt[qe])}else if(lt.isInstancedMesh)_e.renderInstances(qt,Ee,lt.count);else if(ut.isInstancedBufferGeometry){let Ye=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Qt=Math.min(ut.instanceCount,Ye);_e.renderInstances(qt,Ee,Qt)}else _e.render(qt,Ee)};function pe(C,K,ut,ot){U!==null&&C.isNodeMaterial&&U.setObject(ot,C),dt===!0&&mt.setState(C,ut,!1),C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=Fe,C.needsUpdate=!0,Vi(C,K,ot),C.side=Bi,C.needsUpdate=!0,Vi(C,K,ot),C.side=Be):Vi(C,K,ot)}this.compile=function(C,K,ut=null){ut===null&&(ut=C),U!==null&&U.renderStart(C,K,ut),y=ht.get(ut),y.init(K),_.push(y),ut.traverseVisible(function(lt){lt.isLight&&lt.layers.test(K.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),C!==ut&&C.traverseVisible(function(lt){lt.isLight&&lt.layers.test(K.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),vt=this.localClippingEnabled,dt=mt.init(this.clippingPlanes,vt),dt===!0&&mt.setGlobalState(this.clippingPlanes,K),U!==null&&Lt.render(y.state.shadowsArray,ut,K);let ot=new Set;return C.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Dt=lt.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){let Ft=Dt[Wt];pe(Ft,ut,K,lt),ot.add(Ft)}else pe(Dt,ut,K,lt),ot.add(Dt)}),y=_.pop(),U!==null&&U.renderEnd(),ot},this.compileAsync=function(C,K,ut=null){let ot=this.compile(C,K,ut);return new Promise(lt=>{function Dt(){if(ot.forEach(function(Wt){let kt=Ht.get(Wt).currentProgram;(kt===void 0||kt.isReady())&&ot.delete(Wt)}),ot.size===0){lt(C);return}setTimeout(Dt,10)}Et.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Wn=null;function ai(C){Wn&&Wn(C)}function oi(){Oe.stop()}function fs(){Oe.start()}let Oe=new Mf;Oe.setAnimationLoop(ai),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(C){Wn=C,yt.setAnimationLoop(C),C===null?Oe.stop():Oe.start()},yt.addEventListener("sessionstart",oi),yt.addEventListener("sessionend",fs),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(C,K);let ut=yt.enabled===!0&&yt.isPresenting===!0,ot=E!==null&&(W===null||ut)&&E.begin(S,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(K),K=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,K,W),y=ht.get(C,_.length),y.init(K),y.state.textureUnits=Ot.getTextureUnits(),_.push(y),ft.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?it.setFromArrayCamera(K):J.setFromProjectionMatrix(ft,Cn,K.reversedDepth),vt=this.localClippingEnabled,dt=mt.init(this.clippingPlanes,vt),M=Mt.get(C,f.length),M.init(),f.push(M),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Wt=S.xr.getDepthSensingMesh();Wt!==null&&dn(Wt,K,-1/0,S.sortObjects)}dn(C,K,0,S.sortObjects),M.finish(),U!==null&&U.updateLights(y.state.lightsArray),S.sortObjects===!0&&M.sort(D,at),tt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,tt&&Ut.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),dt===!0&&mt.beginShadows();let lt=y.state.shadowsArray;if(Lt.render(lt,C,K),dt===!0&&mt.endShadows(),(ot&&E.hasRenderPass())===!1){let Wt=M.opaque,Ft=M.transmissive;if(y.setupLights(),K.isArrayCamera){let kt=K.cameras;if(Ft.length>0)for(let Kt=0,$t=kt.length;Kt<$t;Kt++){let re=kt[Kt];ds(Wt,Ft,C,re)}tt&&Ut.render(C);for(let Kt=0,$t=kt.length;Kt<$t;Kt++){let re=kt[Kt];pn(M,C,re,re.viewport)}}else Ft.length>0&&ds(Wt,Ft,C,K),tt&&Ut.render(C),pn(M,C,K)}W!==null&&k===0&&(Ot.updateMultisampleRenderTarget(W),Ot.updateRenderTargetMipmap(W)),ot&&E.end(S),C.isScene===!0&&C.onAfterRender(S,C,K),It.resetDefaultState(),X=-1,Q=null,_.pop(),_.length>0?(y=_[_.length-1],Ot.setTextureUnits(y.state.textureUnits),dt===!0&&mt.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?M=f[f.length-1]:M=null,U!==null&&U.renderEnd()};function dn(C,K,ut,ot){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ut=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let Wt=K.isArrayCamera?it:J;if(!C.frustumCulled||C.intersectsFrustum(Wt)){ot&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ft);let Ft=_t.update(C),kt=C.material;kt.visible&&M.push(C,Ft,kt,ut,bt.z,null,K)}}else if(C.isMesh||C.isLine||C.isPoints){let Wt=K.isArrayCamera?it:J;if(!C.frustumCulled||C.intersectsFrustum(Wt)){let Ft=_t.update(C),kt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),bt.copy(Ft.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(ft)),Array.isArray(kt)){let Kt=Ft.groups;for(let $t=0,re=Kt.length;$t<re;$t++){let qt=Kt[$t],oe=kt[qt.materialIndex];oe&&oe.visible&&M.push(C,Ft,oe,ut,bt.z,qt,K)}}else kt.visible&&M.push(C,Ft,kt,ut,bt.z,null,K)}}}let Dt=C.children;for(let Wt=0,Ft=Dt.length;Wt<Ft;Wt++)dn(Dt[Wt],K,ut,ot)}function pn(C,K,ut,ot){let{opaque:lt,transmissive:Dt,transparent:Wt}=C;y.setupLightsView(ut),dt===!0&&mt.setGlobalState(S.clippingPlanes,ut),ot&&xt.viewport(Z.copy(ot)),lt.length>0&&wi(lt,K,ut),Dt.length>0&&wi(Dt,K,ut),Wt.length>0&&wi(Wt,K,ut),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ds(C,K,ut,ot){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ot.id]===void 0){let qt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ot.id]=new vn(1,1,{generateMipmaps:!0,type:qt?kn:_n,minFilter:vi,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Dt=y.state.transmissionRenderTarget[ot.id],Wt=ot.viewport||Z;Dt.setSize(Wt.z*S.transmissionResolutionScale,Wt.w*S.transmissionResolutionScale);let Ft=S.getRenderTarget(),kt=S.getActiveCubeFace(),Kt=S.getActiveMipmapLevel();S.setRenderTarget(Dt),S.getClearColor(N),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),tt&&Ut.render(ut);let $t=S.toneMapping;S.toneMapping=Zn;let re=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),dt===!0&&mt.setGlobalState(S.clippingPlanes,ot),wi(C,ut,ot),Ot.updateMultisampleRenderTarget(Dt),Ot.updateRenderTargetMipmap(Dt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let oe=0,Ee=K.length;oe<Ee;oe++){let ve=K[oe],{object:_e,geometry:Ye,material:Qt,group:Ze}=ve;if(Qt.side===Be&&_e.layers.test(ot.layers)){let ge=Qt.side;Qt.side=Fe,Qt.needsUpdate=!0,An(_e,ut,ot,Ye,Qt,Ze),Qt.side=ge,Qt.needsUpdate=!0,qt=!0}}qt===!0&&(Ot.updateMultisampleRenderTarget(Dt),Ot.updateRenderTargetMipmap(Dt))}S.setRenderTarget(Ft,kt,Kt),S.setClearColor(N,H),re!==void 0&&(ot.viewport=re),S.toneMapping=$t}function wi(C,K,ut){let ot=K.isScene===!0?K.overrideMaterial:null;for(let lt=0,Dt=C.length;lt<Dt;lt++){let Wt=C[lt],{object:Ft,geometry:kt,group:Kt}=Wt,$t=Wt.material;$t.allowOverride===!0&&ot!==null&&($t=ot),Ft.layers.test(ut.layers)&&An(Ft,K,ut,kt,$t,Kt)}}function An(C,K,ut,ot,lt,Dt){U!==null&&lt.isNodeMaterial&&U.setObject(C,lt),C.onBeforeRender(S,K,ut,ot,lt,Dt),C.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),lt.onBeforeRender(S,K,ut,ot,C,Dt),lt.transparent===!0&&lt.side===Be&&lt.forceSinglePass===!1?(lt.side=Fe,lt.needsUpdate=!0,S.renderBufferDirect(ut,K,ot,lt,C,Dt),lt.side=Bi,lt.needsUpdate=!0,S.renderBufferDirect(ut,K,ot,lt,C,Dt),lt.side=Be):S.renderBufferDirect(ut,K,ot,lt,C,Dt),C.onAfterRender(S,K,ut,ot,lt,Dt)}function Gi(C){let K=0;for(let ut of C)ut.texture!==null&&K++;return K}function Vi(C,K,ut){K.isScene!==!0&&(K=wt);let ot=Ht.get(C),lt=y.state.lights,Dt=y.state.shadowsArray,Wt=lt.state.version,Ft=gt.getParameters(C,lt.state,Dt,K,ut,y.state.lightProbeGridArray),kt=gt.getProgramCacheKey(Ft),Kt=ot.programs;ot.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let $t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ot.envMap=B.get(C.envMap||ot.environment,$t),ot.envMapRotation=ot.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Kt===void 0&&(C.addEventListener("dispose",Vt),Kt=new Map,ot.programs=Kt,ot.programVariants=new Map);let re=Kt.get(kt);if(re!==void 0){if(ot.currentProgram===re&&ot.lightsStateVersion===Wt)return ps(C,Ft),re}else Ft.uniforms=gt.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,ut,Ft),C.onBeforeCompile(Ft,S),re=gt.acquireProgram(Ft,kt),Kt.set(kt,re),ot.uniforms=Ft.uniforms;let qt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=mt.uniform),ps(C,Ft),ot.needsLights=Jr(C),ot.lightsStateVersion=Wt,ot.needsLights&&(qt.ambientLightColor.value=lt.state.ambient,qt.sunLights.value=lt.state.sun,qt.sunLightShadows.value=lt.state.sunShadow,qt.directionalLights.value=lt.state.directional,qt.directionalLightShadows.value=lt.state.directionalShadow,qt.spotLights.value=lt.state.spot,qt.spotLightShadows.value=lt.state.spotShadow,qt.rectAreaLights.value=lt.state.rectArea,qt.ltc_1.value=lt.state.rectAreaLTC1,qt.ltc_2.value=lt.state.rectAreaLTC2,qt.pointLights.value=lt.state.point,qt.pointLightShadows.value=lt.state.pointShadow,qt.hemisphereLights.value=lt.state.hemi,qt.sunShadowMatrix.value=lt.state.sunShadowMatrix,qt.sunShadowCascade.value=lt.state.sunShadowCascade,qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,qt.spotLightMatrix.value=lt.state.spotLightMatrix,qt.spotLightMap.value=lt.state.spotLightMap,qt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.numLightProbeGrids=Gi(y.state.lightProbeGridArray),ot.currentProgram=re,ot.uniformsList=null,re}function $s(C,K,ut,ot,lt){let Dt=Ht.get(C),Wt=Dt.currentProgram.id+","+ot+","+lt,Ft=Dt.programVariants.get(Wt);return Ft===void 0?(Ft=Vi(C,K,ut),Dt.programVariants.set(Wt,Ft)):(Dt.currentProgram=Ft,Dt.uniformsList=null,Dt.outputColorSpace=ot,Dt.toneMapping=lt),Ft}function li(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Hs.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function ps(C,K){let ut=Ht.get(C);ut.outputColorSpace=K.outputColorSpace,ut.batching=K.batching,ut.batchingColor=K.batchingColor,ut.instancing=K.instancing,ut.instancingColor=K.instancingColor,ut.instancingMorph=K.instancingMorph,ut.skinning=K.skinning,ut.morphTargets=K.morphTargets,ut.morphNormals=K.morphNormals,ut.morphColors=K.morphColors,ut.morphTargetsCount=K.morphTargetsCount,ut.numClippingPlanes=K.numClippingPlanes,ut.numIntersection=K.numClipIntersection,ut.vertexAlphas=K.vertexAlphas,ut.vertexTangents=K.vertexTangents,ut.toneMapping=K.toneMapping}function tr(C,K,ut,ot,lt){K.isScene!==!0&&(K=wt),Ot.resetTextureUnits();let Dt=K.fog,Wt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Ft=W===null?S.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fe.workingColorSpace,kt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Kt=B.get(ot.envMap||Wt,kt),$t=ot.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,re=!!ut.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),qt=!!ut.morphAttributes.position,oe=!!ut.morphAttributes.normal,Ee=!!ut.morphAttributes.color,ve=Zn;ot.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ve=S.toneMapping);let _e=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ye=_e!==void 0?_e.length:0,Qt=Ht.get(ot),Ze=y.state.lights;if(dt===!0&&(vt===!0||C!==Q)){let be=C===Q&&ot.id===X;mt.setState(ot,C,be)}let ge=!1,Wi=!1;ot.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Ze.state.version||lt.isBatchedMesh&&Qt.batching===!1||!lt.isBatchedMesh&&Qt.batching===!0||lt.isBatchedMesh&&Qt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Qt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Qt.instancing===!1||!lt.isInstancedMesh&&Qt.instancing===!0||lt.isSkinnedMesh&&Qt.skinning===!1||!lt.isSkinnedMesh&&Qt.skinning===!0||lt.isInstancedMesh&&Qt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Qt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Qt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Qt.instancingMorph===!1&&lt.morphTexture!==null||Qt.envMap!==Kt||ot.fog===!0&&Qt.fog!==Dt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==mt.numPlanes||Qt.numIntersection!==mt.numIntersection)||Qt.vertexAlphas!==$t||Qt.vertexTangents!==re||Qt.morphTargets!==qt||Qt.morphNormals!==oe||Qt.morphColors!==Ee||Qt.morphTargetsCount!==Ye||Qt.numLightProbeGrids!==Gi(y.state.lightProbeGridArray)?ge=!0:(Qt.outputColorSpace!==Ft||Qt.toneMapping!==ve)&&(Wi=!0):(ge=!0,Qt.__version=ot.version);let qe=Qt.currentProgram;(ge===!0||Wi===!0)&&(qe=Wi===!0?$s(ot,K,lt,Ft,ve):Vi(ot,K,lt),U&&ot.isNodeMaterial&&U.onUpdateProgram(ot,qe,Qt));let Kr=!1,Ai=!1,Xi=!1,me=qe.getUniforms(),Ve=Qt.uniforms;if(xt.useProgram(qe.program)&&(Kr=!0,Ai=!0,Xi=!0),ot.id!==X&&(X=ot.id,Ai=!0),Kr||Q!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",C.projectionMatrix),me.setValue(L,"viewMatrix",C.matrixWorldInverse);let ke=me.map.cameraPosition;ke!==void 0&&ke.setValue(L,Tt.setFromMatrixPosition(C.matrixWorld)),Bt.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,Ai=!0,Xi=!0)}if(Qt.needsLights&&(Ze.state.sunShadowMap.length>0&&me.setValue(L,"sunShadowMap",Ze.state.sunShadowMap,Ot),Ze.state.directionalShadowMap.length>0&&me.setValue(L,"directionalShadowMap",Ze.state.directionalShadowMap,Ot),Ze.state.spotShadowMap.length>0&&me.setValue(L,"spotShadowMap",Ze.state.spotShadowMap,Ot),Ze.state.pointShadowMap.length>0&&me.setValue(L,"pointShadowMap",Ze.state.pointShadowMap,Ot)),lt.isSkinnedMesh){me.setOptional(L,lt,"bindMatrix"),me.setOptional(L,lt,"bindMatrixInverse");let be=lt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),me.setValue(L,"boneTexture",be.boneTexture,Ot))}lt.isBatchedMesh&&(me.setOptional(L,lt,"batchingTexture"),me.setValue(L,"batchingTexture",lt._matricesTexture,Ot),me.setOptional(L,lt,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",lt._indirectTexture,Ot),me.setOptional(L,lt,"batchingColorTexture"),lt._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",lt._colorsTexture,Ot));let Pn=ut.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Y.update(lt,ut,qe),(Ai||Qt.receiveShadow!==lt.receiveShadow)&&(Qt.receiveShadow=lt.receiveShadow,me.setValue(L,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(Ve.envMapIntensity.value=K.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=nx()),Ai){if(me.setValue(L,"toneMappingExposure",S.toneMappingExposure),Qt.needsLights&&ms(Ve,Xi),Dt&&ot.fog===!0&&Ct.refreshFogUniforms(Ve,Dt),Ct.refreshMaterialUniforms(Ve,ot,$,q,y.state.transmissionRenderTarget[C.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let be=b,ke=0;for(let Xn of y.state.lightProbeGridArray)Xn.texture!==null&&(be.textures[ke]=Xn.texture,be.min[ke]=Xn.boundingBox.min,be.max[ke]=Xn.boundingBox.max,be.resolution[ke]=Xn.resolution,be.intensity[ke]=Xn.intensity,ke++);for(let Xn in be)be[Xn].length=ke;Ve.probesSH.value=be.textures,Ve.probesMin.value=be.min,Ve.probesMax.value=be.max,Ve.probesResolution.value=be.resolution,Ve.probesIntensity.value=be.intensity}Hs.upload(L,li(Qt),Ve,Ot)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Hs.upload(L,li(Qt),Ve,Ot),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&me.setValue(L,"center",lt.center),me.setValue(L,"modelViewMatrix",lt.modelViewMatrix),me.setValue(L,"normalMatrix",lt.normalMatrix),me.setValue(L,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){let be=ot.uniformsGroups;for(let ke=0,Xn=be.length;ke<Xn;ke++){let Wh=be[ke];Pt.update(Wh,qe),Pt.bind(Wh,qe)}}return qe}function ms(C,K){C.ambientLightColor.needsUpdate=K,C.sunLights.needsUpdate=K,C.sunLightShadows.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Jr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,K,ut){let ot=Ht.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=K,Ht.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ut,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let ut=Ht.get(C);ut.__webglFramebuffer=K,ut.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,ut=0){W=C,z=K,k=ut;let ot=null,lt=!1,Dt=!1;if(C){let Ft=Ht.get(C);if(Ft.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(L.FRAMEBUFFER,Ft.__webglFramebuffer),Z.copy(C.viewport),P.copy(C.scissor),R=C.scissorTest,xt.viewport(Z),xt.scissor(P),xt.setScissorTest(R),X=-1;return}else if(Ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(C);else if(Ft.__hasExternalTextures)Ot.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(Ft.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(C)}}let kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Dt=!0);let Kt=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?ot=Kt[K][ut]:ot=Kt[K],lt=!0):C.samples>0&&Ot.useMultisampledRTT(C)===!1?ot=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?ot=Kt[ut]:ot=Kt,Z.copy(C.viewport),P.copy(C.scissor),R=C.scissorTest}else Z.copy(et).multiplyScalar($).round(),P.copy(V).multiplyScalar($).round(),R=rt;if(ut!==0&&(ot=O),xt.bindFramebuffer(L.FRAMEBUFFER,ot)&&xt.drawBuffers(C,ot),xt.viewport(Z),xt.scissor(P),xt.setScissorTest(R),lt){let Ft=Ht.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,ut)}else if(Dt){let Ft=K;for(let kt=0;kt<C.textures.length;kt++){let Kt=Ht.get(C.textures[kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+kt,Kt.__webglTexture,ut,Ft)}}else if(C!==null&&ut!==0){let Ft=Ht.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,ut)}X=-1};function Pe(C){let K=Ht.get(C);return(K.__readFormat!==C.format||K.__readType!==C.type)&&(K.__readFormat=C.format,K.__readType=C.type,K.__formatReadable=Bt.textureFormatReadable(C.format),K.__typeReadable=Bt.textureTypeReadable(C.type)),K}this.readRenderTargetPixels=function(C,K,ut,ot,lt,Dt,Wt,Ft=0){if(!(C&&C.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Kt=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,kt);try{let $t=C.textures[Ft],re=$t.format,qt=$t.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let oe=Pe($t);if(oe.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ot&&ut>=0&&ut<=C.height-lt&&L.readPixels(K,ut,ot,lt,Rt.convert(re),Rt.convert(qt),Dt)}finally{xt.bindFramebuffer(L.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(C,K,ut,ot,lt,Dt,Wt,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(K>=0&&K<=C.width-ot&&ut>=0&&ut<=C.height-lt){let Kt=xt.getBoundFramebuffer(L.READ_FRAMEBUFFER);xt.bindFramebuffer(L.READ_FRAMEBUFFER,kt);let $t=C.textures[Ft],re=$t.format,qt=$t.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let oe=Pe($t);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.bufferData(L.PIXEL_PACK_BUFFER,Dt.byteLength,L.STREAM_READ),L.readPixels(K,ut,ot,lt,Rt.convert(re),Rt.convert(qt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(L.READ_FRAMEBUFFER,Kt);let ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qu(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Dt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ee),L.deleteSync(ve),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,ut=0){let ot=Math.pow(2,-ut),lt=Math.floor(C.image.width*ot),Dt=Math.floor(C.image.height*ot),Wt=K!==null?K.x:0,Ft=K!==null?K.y:0;Ot.setTexture2D(C,0),xt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,ut,0,0,Wt,Ft,lt,Dt),xt.unbindTexture()},this.copyTextureToTexture=function(C,K,ut=null,ot=null,lt=0,Dt=0){let Wt,Ft,kt,Kt,$t,re,qt,oe,Ee,ve=C.isCompressedTexture?C.mipmaps[Dt]:C.image;if(ut!==null)Wt=ut.max.x-ut.min.x,Ft=ut.max.y-ut.min.y,kt=ut.isBox3?ut.max.z-ut.min.z:1,Kt=ut.min.x,$t=ut.min.y,re=ut.isBox3?ut.min.z:0;else{let me=Math.pow(2,-lt);Wt=Math.floor(C.width*me),Ft=Math.floor(C.height*me),C.isDataArrayTexture?kt=ve.depth:C.isData3DTexture?kt=Math.floor(ve.depth*me):kt=1,Kt=0,$t=0,re=0}ot!==null?(qt=ot.x,oe=ot.y,Ee=ot.z):(qt=0,oe=0,Ee=0);let _e=Rt.convert(K.format),Ye=Rt.convert(K.type),Qt;K.isData3DTexture?(Ot.setTexture3D(K,0),Qt=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ot.setTexture2DArray(K,0),Qt=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(K,0),Qt=L.TEXTURE_2D),xt.activeTexture(L.TEXTURE0),xt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),xt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),xt.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let Ze=xt.getParameter(L.UNPACK_ROW_LENGTH),ge=xt.getParameter(L.UNPACK_IMAGE_HEIGHT),Wi=xt.getParameter(L.UNPACK_SKIP_PIXELS),qe=xt.getParameter(L.UNPACK_SKIP_ROWS),Kr=xt.getParameter(L.UNPACK_SKIP_IMAGES);xt.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Kt),xt.pixelStorei(L.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,re);let Ai=C.isDataArrayTexture||C.isData3DTexture,Xi=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let me=Ht.get(C),Ve=Ht.get(K),Pn=Ht.get(me.__renderTarget),be=Ht.get(Ve.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,Pn.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ke=0;ke<kt;ke++)Ai&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,lt,re+ke),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(K).__webglTexture,Dt,Ee+ke)),L.blitFramebuffer(Kt,$t,Kt+Wt,$t+Ft,qt,oe,qt+Wt,oe+Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(lt!==0||C.isRenderTargetTexture||Ht.has(C)){let me=Ht.get(C),Ve=Ht.get(K);xt.bindFramebuffer(L.READ_FRAMEBUFFER,G),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let Pn=0;Pn<kt;Pn++)Ai?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.__webglTexture,lt,re+Pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,lt),Xi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,Dt,Ee+Pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,Dt),lt!==0?L.blitFramebuffer(Kt,$t,Kt+Wt,$t+Ft,qt,oe,qt+Wt,oe+Ft,L.COLOR_BUFFER_BIT,L.NEAREST):Xi?L.copyTexSubImage3D(Qt,Dt,qt,oe,Ee+Pn,Kt,$t,Wt,Ft):L.copyTexSubImage2D(Qt,Dt,qt,oe,Kt,$t,Wt,Ft);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xi?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Qt,Dt,qt,oe,Ee,Wt,Ft,kt,_e,Ye,ve.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(Qt,Dt,qt,oe,Ee,ve.width,ve.height,kt,_e,ve.data):L.texSubImage3D(Qt,Dt,qt,oe,Ee,Wt,Ft,kt,_e,Ye,ve):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Dt,qt,oe,Wt,Ft,_e,Ye,ve.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Dt,qt,oe,ve.width,ve.height,_e,ve.data):L.texSubImage2D(L.TEXTURE_2D,Dt,qt,oe,Wt,Ft,_e,Ye,ve);xt.pixelStorei(L.UNPACK_ROW_LENGTH,Ze),xt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),xt.pixelStorei(L.UNPACK_SKIP_PIXELS,Wi),xt.pixelStorei(L.UNPACK_SKIP_ROWS,qe),xt.pixelStorei(L.UNPACK_SKIP_IMAGES,Kr),Dt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&L.generateMipmap(Qt),xt.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&Ot.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ot.setTextureCube(C,0):C.isData3DTexture?Ot.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ot.setTexture2DArray(C,0):Ot.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){z=0,k=0,W=null,xt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Ws=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Nr=(i,t,e)=>({value:new st(i,t,e)}),Pf=new Ii(new Uint8Array([255,255,255,255]),1,1);Pf.needsUpdate=!0;var Df={uT:{value:0},uRes:{value:new le(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ae},uTop:{value:new ae},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Nr(.4,.8,.45),uSunC:Nr(.6,.6,.6),uSkyC:Nr(.5,.5,.5),uGndC:Nr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Xt(0,-999,0,0))},uLampC:Nr(1,.72,.4),uSh:{value:Pf},uShM:{value:new ye},uShOn:{value:0}},Ur=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var We=Df;var ix="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var sx=()=>new Re({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Df),side:Be,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${ix}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ws?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var el=class{constructor(t){this.max=t;let e=this.geo=new br;e.setAttribute("position",new sn([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new gr(new Float32Array(t*s),s);r.setUsage(Gc),e.setAttribute(n,r)}this.mesh=new Ce(e,sx()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};var lA=Tn(il()),cA=Tn(Ff()),hA=Tn(Bf()),uA=Tn(Nf()),fA=Tn(Uf()),dA=Tn(Of()),pA=Tn(kf());var hl=i=>new st(i[0],i[1],i[2]),bn=(i,t,e,n)=>{let s=(r,a)=>{let c=r.clone().normalize(),l=a.clone().addScaledVector(c,-a.dot(c)).normalize();return new ye().makeBasis(c,l,new st().crossVectors(c,l))};return new Ln().setFromRotationMatrix(s(hl(e),hl(n)).multiply(s(hl(i),hl(t)).transpose()))};function zf(i){let t=i.humanoid,e=v=>t.getNormalizedBoneNode(v),n=v=>t.getRawBoneNode(v),s=v=>v.getWorldPosition(new st);i.scene.updateMatrixWorld(!0);let r={};for(let v of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[v]=s(n(v));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,c=e("hips").position.clone(),l={},o=(v,w,b)=>{l[v]=w;let M=e(v);M&&M.quaternion.copy(b?l[b].clone().invert().multiply(w):w)},p=[1,0,0],m=[0,1,0],u=[0,0,1],d=v=>v.map(w=>-w),g=(v,w,b)=>v.map((M,y)=>M+(w[y]-M)*b),A=(v,w)=>v.map((b,M)=>b-w[M]),x=(v,w)=>[v[1]*w[2]-v[2]*w[1],v[2]*w[0]-v[0]*w[2],v[0]*w[1]-v[1]*w[0]];function h(v,w){o("hips",bn(m,p,v.up,v.left)),o("spine",bn(m,p,g(v.up,v.cu,.4),g(v.left,v.cl,.35)),"hips"),o("chest",bn(m,p,g(v.up,v.cu,.8),g(v.left,v.cl,.7)),"spine"),o("upperChest",bn(m,p,v.cu,v.cl),"chest");let b=x(v.hu,v.hf);o("neck",bn(m,p,g(v.cu,v.hu,.5),g(v.cl,b,.5)),"upperChest"),o("head",bn(m,p,v.hu,b),"neck");for(let[y,f,_]of[["left","L",1],["right","R",-1]]){let E=A(v["kn"+f],v["hi"+f]),S=A(v["an"+f],v["kn"+f]),I=v.left,U=d(m);o(y+"UpperLeg",bn(U,p,E,I),"hips"),o(y+"LowerLeg",bn(U,p,S,I),y+"UpperLeg"),o(y+"Foot",bn(u,m,v["fw"+f],d(v["so"+f])),y+"LowerLeg"),o(y+"Toes",bn(u,m,v["tw"+f],g(d(v["so"+f]),m,.2)),y+"Foot");let O=A(v["el"+f],v["sh"+f]),G=v["fd"+f],F=[_,0,0],z=[0,-_,0],k=x(O,G);Math.hypot(...k)<.04&&(k=x(O,v.cf));let W=Math.max(0,O[1]/.25+.2)*.45,X=A(v["sh"+f],v.che),Q=X[0]*v.cf[0]+X[1]*v.cf[1]+X[2]*v.cf[2],Z=g(g(v.cl.map(j=>j*_),v.cu,W-.06+(w.br||0)*.1),v.cf,Q*3.2);o(y+"Shoulder",bn(F,u,Z,v.cf),"upperChest"),o(y+"UpperArm",bn(F,z,O,k),y+"Shoulder"),o(y+"LowerArm",bn(F,z,G,k),y+"UpperArm"),o(y+"Hand",l[y+"LowerArm"].clone(),y+"LowerArm");let P=w.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[q,$]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let D=e(y+j+q);D&&D.rotation.set(0,0,-_*$*P)}let R=e(y+"ThumbMetacarpal"),N=e(y+"ThumbProximal"),H=e(y+"ThumbDistal");R&&R.rotation.set(0,_*.35*P,-_*.25*P),N&&N.rotation.set(0,_*.55*P,0),H&&H.rotation.set(0,_*.6*P,0)}let M=((v.hiL[1]+v.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(c.x+v.pel[0]*a,c.y+M-r.leftUpperLeg.y,c.z+v.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:h}}var Hf=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var rx=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],ax=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,ox=(i,t)=>{let e=0;for(let[n,s,r,a,c,l]of rx){let o=Math.abs(t-n);o>180&&(o=360-o),e+=l*Math.exp(-Math.pow(o/s,2)-Math.pow((i-r)/(i>r?a:c),2))}return e};var Gf=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=ox(t,Math.atan2(Math.abs(i)-.077,e-ax(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Hf(.16,.26,t)*(1-Hf(.56,.63,t))};var fh=Math.PI/2,Hn=(i,t,e)=>Math.max(t,Math.min(e,i)),ss=(i,t,e)=>(e=Hn((e-i)/(t-i),0,1),e*e*(3-2*e)),fl=(i,t)=>Math.exp(-i*i/(2*t*t)),xi=(i,t,e,n,s=1.4,r=0)=>(a,c)=>{let l=a-i[0],o=c-i[1],p=Math.hypot(l,o)||1e-9,m=t[0]-i[0],u=t[1]-i[1],d=Math.hypot(m,u),g=Math.acos(Hn((l*m+o*u)/(p*d),-1,1))*57.3;if(g>=n||p>=d*s)return[0,0,0];let A=Math.cos(g/n*fh)**2,x=A*(p<d?Math.sin(p/d*fh)**1.5:Math.cos((p-d)/(d*(s-1))*fh)**1.2)*e*.001;return[-l/p*x,-o/p*x,p<d?r*.001*A*Math.sin(p/d*Math.PI):0]},an=(i,t,e,n)=>(s,r)=>{let a=fl(s-i[0],t)*fl(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Oi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},lx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},_i=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],ul=_i.length,yi=Object.fromEntries(_i.map((i,t)=>[i,t])),dh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],cx=([i,t,e,n,s,r,a,c,l,o])=>{let p=Math.min(12.5,s*1e3),m=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),u=[.06,t-.016],d=[.058,r+.002];return{frontM:xi([a*.8,c+.062],[a+.002,c],5.5,30,1.35),frontL:xi([l-.004,o+.06],[l-.012,o+.002],5,34,1.35),corr:Oi(xi([.002,c-.02],[a+.01,c],5.2,42,1.55),an([a*.5,c-.004],.008,.01,[0,-1.2,1])),proc:Oi(xi([.002,t-.012],[a*.55,c-.006],3.2,34,1.5),an([.004,t+.006],.006,.006,[0,0,.8])),palp:Oi(an([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),an([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:Oi(an([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),an([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),an([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),an([l,o],.014,.008,[-.4,-1,0])),lev:an([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:Oi(xi(u,[s,r],p*.62,40,m(u),1.2),an([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Oi(xi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),an([.01,1.409],.006,.007,[1,1.6,.3])),ris:xi(d,[s,r],p*.42,30,m([.058,r])),dep:xi([s+.012,r-.034],[s,r],p*.36,24,1.25),depL:xi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Oi(an([0,r-.02],.012,.008,[0,3.4,1]),an([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,A)=>{let x=1-ss(.012,.03,Math.hypot(g,(A-r)*1.6));return[-g*.3*x,-(A-r)*.18*x,1.6*.001*x*fl(g,.012)]},mass:Oi(an([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,A)=>{let x=(1-ss(.01,.022,Math.abs(g)))*fl(A-r,.007);return[0,-(A-r)*.38*x,-.4*.001*x]}),jaw:(g,A)=>{let x=ss(r-.002,r-.03,A)*(1-ss(.045,.07,Math.abs(g)));return[0,-6*.001*x,-1.2*.001*x]}}},hx={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function ux(i,t){let e=1-Hn(i.mouth*1.6,0,1),n=Math.max(ss(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,c)=>{t[yi[a]]=c};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Hn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Or=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function Vf(i,t,e){let n=lx[i.id],s=hx[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,c=t.attributes.normal.array,l=t.attributes.shade.array,o=t.attributes.si.array,p=t.attributes.mb.array,m=t.attributes.ma.array,u=t.attributes.sway.array,d=[],g=[];for(let q=0;q<r;q++){if(o[q*4]!==5||u[q])continue;let $=Or(l,q,255,210,200)?0:Or(l,q,220,211,220)?1:Or(l,q,255,255,255)?2:Or(l,q,200,154,154)?3:Or(l,q,240,232,232)?4:-1;$>=0&&(d.push(q),g.push($))}let A=d.length;if(!A)return null;let x=(q,$)=>i.lo[$]+a[q*3+$]/65535*(i.hi[$]-i.lo[$]),h=d.map(q=>x(q,0)),v=d.map(q=>x(q,1)),w=d.map(q=>x(q,2)),b=[];for(let q=0;q<A;q++)!g[q]&&w[q]>-.02&&c[d[q]*3+2]>20&&b.push(q);let M=(q,$)=>{let D=0,at=0;for(let et of b){let V=(h[et]-q)**2+(v[et]-$)**2+4e-6,rt=1/(V*V);D+=rt*w[et],at+=rt}return D/at},y=.004,f=cx(n),_=_i.map(()=>[]);for(let q=0;q<A;q++){let $=h[q],D=v[q],at=w[q];if(at<-.045||g[q]===4)continue;let et=ss(-.045,-.01,at),V=null,rt=0;_i.forEach((J,it)=>{if(!(g[q]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let dt of[1,-1]){let vt=ss(-.004,.004,dt*$)*et;if(!vt)continue;let ft=f[J](dt*$,D),Tt=ft[0]*dt*vt*dh[it],bt=ft[1]*vt*dh[it];Math.abs(Tt)+Math.abs(bt)+Math.abs(ft[2])<2e-5||(V===null&&(V=at>0?(M($+y,D)-M($-y,D))/(2*y):0,rt=at>0?(M($,D+y)-M($,D-y))/(2*y):0),_[it].push(q,dt>0?0:1,Tt,bt,ft[2]*vt*dh[it]+Hn(V,-1.5,1.5)*Tt+Hn(rt,-1.5,1.5)*bt))}})}let E=_.map(q=>Float32Array.from(q)),S=new Float32Array(A*3),I=new Float32Array(A*3);d.forEach((q,$)=>{for(let D=0;D<3;D++)S[$*3+D]=p[q*3+D]/127*i.mo,I[$*3+D]=m[q*3+D]/127*i.mo});let U=new e(new Float32Array(r*3),3);U.setUsage(35048),t.setAttribute("mb",U);let O=[];{let q=d[0],$=q;for(let D of d)D>$+40&&(O.push([q*3,($-q+1)*3]),q=D),$=D;O.push([q*3,($-q+1)*3])}let G=new Float32Array(ul),F=new Float32Array(ul),z=new Float32Array(A*3),k={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},W=Math.min(1,(n[3]/.014)**1.5),X=_i.map(q=>(s.g[q]||1)*(q==="palp"?W:1)),Q=_i.map(q=>s.r[q]||0),Z=_i.map(q=>s.lr&&s.lr[q]||[1,1]),P=s.r.close||0,R=_i.map(q=>s.e&&s.e[q]||0),N=r*7%10,H=0,j=(q,$)=>{z.fill(0);let D=[0,0],at=1-H;for(let rt=0;rt<2;rt++)D[rt]=Hn(P*at+q[yi.orb]*.42+q[yi.palp]*.22-q[yi.lev]*.15,-.12,1)*(1-$)+$;let et=q[yi.jaw]*.84;for(let rt=0;rt<A;rt++){let J=h[rt]>0?D[0]:D[1];for(let it=0;it<3;it++)z[rt*3+it]=S[rt*3+it]*J+I[rt*3+it]*et;g[rt]===4&&(z[rt*3+2]=-.0024-.0016*Math.max(0,J))}for(let rt=0;rt<ul;rt++){let J=q[rt];if(J<.004)continue;let it=E[rt],dt=Math.min(1.5,J*Z[rt][0]),vt=Math.min(1.5,J*Z[rt][1]);for(let ft=0;ft<it.length;ft+=5){let Tt=it[ft]*3,bt=it[ft+1]?vt:dt;z[Tt]+=it[ft+2]*bt,z[Tt+1]+=it[ft+3]*bt,z[Tt+2]+=it[ft+4]*bt}}let V=U.array;for(let rt=0;rt<A;rt++){let J=d[rt]*3;V[J]=z[rt*3],V[J+1]=z[rt*3+1],V[J+2]=z[rt*3+2]}U.clearUpdateRanges();for(let[rt,J]of O)U.addUpdateRange(rt,J);U.needsUpdate=!0};return{now:F,count:A,names:_i,write:j,drive(q,$){for(let at in k)k[at]=Hn(q[at]||0,0,1);ux(k,G),N+=$,H+=(Hn(k.ef*1.3+k.joy+k.grit+k.wow,0,1)-H)*($>0?Math.min(1,$*4):1);let D=1+.07*Math.sin(N*31)*k.ef;for(let at=0;at<ul;at++){let et=Hn((G[at]*X[at]+R[at]*k.ef)*1.2*(at===yi.mass||at===yi.palp?D:1)+Q[at]*(1-.6*H)*(at===yi.zyg?1-k.ef:1),0,1.4),V=et>F[at];F[at]+=(et-F[at])*($>0?Math.min(1,$*(at===yi.jaw?22:V?12:4)):1)}j(F,Hn(q.blink||0,0,1))}}}var ii=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ii.push(i+t);var dl=ii.length,ki={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){ki[i+"Shoulder"]="upperChest",ki[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])ki[i+t]=i+e}function fx(i){let t={},e=new xn;for(let s of ii){let r=t[s]=new xn,a=i[s],c=ki[s]?i[ki[s]]:[0,0,0];r.position.set(a[0]-c[0],a[1]-c[1],a[2]-c[2]),(ki[s]?t[ki[s]]:e).add(r)}let n=zf({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),ii.forEach((c,l)=>{let o=t[c].matrixWorld.elements,p=i[c],m=l*12;for(let u=0;u<3;u++){let d=o[u],g=o[4+u],A=o[8+u];a[m+u*4]=d,a[m+u*4+1]=g,a[m+u*4+2]=A,a[m+u*4+3]=o[12+u]-(d*p[0]+g*p[1]+A*p[2])}})}}var mh=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${dl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Wf=mh+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,dx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Xf=dx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,px=mh+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",mx="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",gx={uKey:{value:new st(-.38,.66,.65)},uKeyC:{value:new st(.86,.8,.8)},uAmb:{value:new st(.2,.2,.27)},uRim:{value:new st(.1,.12,.3)},uFog:{value:0},uFogC:{value:new st},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new ye},uSd:{value:null},uSdM:{value:new ye}},vx=["haru","mio","tou"];function xx(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,c=i.attributes.sw.array,l=i.attributes.sway.array,o=i.attributes.glow.array,p=d=>(d=Math.max(0,Math.min(1,d)),d*d*(3-2*d)),m=(d,g,A,x)=>p(1-Math.abs(d-g)/(d<g?A:x)),u=t.joints;for(let d=0;d<e;d++){if(l[d]||o[d]>50)continue;let g=t.lo[1]+s[d*3+1]/65535*(t.hi[1]-t.lo[1]),A=r[d*3+2]/127;["left","right"].forEach((x,h)=>{let v=ii.indexOf(x+"UpperLeg"),w=v+1,b=0;for(let I=0;I<4;I++)(a[d*4+I]===v||a[d*4+I]===w)&&(b+=c[d*4+I]/255);if(b<.3)return;let M=t.lo[0]+s[d*3]/65535*(t.hi[0]-t.lo[0]),y=t.lo[2]+s[d*3+2]/65535*(t.hi[2]-t.lo[2]);n[d*4+3]=Math.round(vx.includes(t.id)?0:Gf(M,g,y)*127);let f=u[x+"UpperLeg"][1],_=u[x+"LowerLeg"][1],E=u[x+"Foot"][1];[I=>m((f-I)/(f-_),.52,.42,.4)*p(A*.9+.45),I=>m((f-I)/(f-_),.6,.28,.34)*p(-A*.9+.35),I=>m((_-I)/(_-E),.27,.22,.42)*p(-A*.8+.5)].forEach((I,U)=>{let O=I(g)*b;O>n[d*4+1]/127&&(n[d*4]=h*4+U,n[d*4+1]=Math.round(Math.min(1,O)*127),n[d*4+2]=Math.round(Math.max(-1,Math.min(1,(I(g+.01)-I(g-.01))/.02*b/20))*127))})})}return n}function yx(i,t){let e=t.n,n=new Int8Array(e*2),s=y=>i.attributes[y].array,r=s("position"),a=s("normal"),c=s("si"),l=s("sw"),o=s("shade"),p=s("sway"),m=s("glow"),u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),d=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!d)return n;let g=(y,f)=>t.lo[f]+r[y*3+f]/65535*(t.hi[f]-t.lo[f]),A=y=>o[y*3]<<16|o[y*3+1]<<8|o[y*3+2],x=new Uint8Array(e),h=new Map;for(let y=0;y<e;y++){let f=0;for(let U=1;U<4;U++)l[y*4+U]>l[y*4+f]&&(f=U);let _=x[y]=c[y*4+f],E=g(y,1);if(p[y]||m[y]||o[y*3]>250&&o[y*3+1]<216)continue;let S=A(y),I=h.get(S)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(S,I),_===3&&I.chest++,I.y1=Math.max(I.y1,E),E>.3&&E<.5&&I.shin++,E>.3&&(I.y0=Math.min(I.y0,E)),_>5&&_<9&&(I.x1=Math.max(I.x1,Math.abs(g(y,0))))}let v=[...h.entries()].sort((y,f)=>f[1].chest-y[1].chest)[0];if(!v)return n;let w=v[1],b=y=>y>5&&y<9||y>13&&y<17,M=y=>y===10||y===11||y===18||y===19;for(let y=0;y<e;y++){let f=h.get(A(y)),_=x[y];if(!f||p[y]||m[y])continue;let E=g(y,0),S=g(y,1),I=a[y*3+2]/127,U=A(y)===v[0],O=0,G=0;if(b(_)){let F=Math.max(0,Math.min(1,(Math.abs(E)-.17)/(w.x1-.17)));O=(w.x1>.42?Math.sin(Math.PI*F):F)*d.top,G=E>0?1:-1}else if(U&&_<4)O=(.3+.7*u((1.15-S)/.32))*u((1.34-S)/.1)*(1-u(I*2)*u((S-.95)/.08))*d.top;else if(f.y1>.8&&(!U||w.shin>9)&&(M(_)||_===0)&&S>.03){let F=f.shin>9?.1:f.y0;O=(f.shin>9?.55:.25+.75*u((.8-S)/Math.max(.05,.8-F)))*u((.74-S)/.14)*u((S-.08)/.1)*d.leg,G=.5}n[y*2]=Math.round(Math.min(1,O)*127),n[y*2+1]=Math.round(G*127)}return n}var ph={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Yf(i,t){let e={},n=null;async function s(l,o,p){let m=await fetch(l);if(!m.ok)throw new Error("lite.bin "+m.status);let u=new Uint8Array(await m.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let d=new DataView(u.buffer),g=d.getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(u.subarray(4,4+g))),x=4+g;for(let h of A){let v=u.slice(x+h.at,x+h.at+h.bin).buffer,w=0,b=(O,G)=>{let F=new O(v,w,G);return w+=F.byteLength,F},M=new nn,y=h.n,f=(O,G,F,z)=>M.setAttribute(O,new De(G,F,z)),_=b(Uint16Array,h.ni);M.setIndex(new De(_,1)),f("position",b(Uint16Array,y*3),3,!0),f("uv",b(Uint16Array,y*2),2,!0),f("normal",b(Int8Array,y*3),3,!0);let E=b(Int8Array,y*12);["mb","ma","mh","ms"].forEach((O,G)=>{let F=new Int8Array(y*3);for(let z=0;z<y;z++)for(let k=0;k<3;k++)F[z*3+k]=E[z*12+G*3+k];f(O,F,3,!0)}),f("sway",b(Uint8Array,y),1,!0),f("shade",b(Uint8Array,y*3),3,!0),f("line",b(Uint8Array,y*3),3,!0),f("glow",b(Uint8Array,y),1,!0),f("si",b(Uint8Array,y*4),4,!1),f("sw",b(Uint8Array,y*4),4,!0),M.setAttribute("mu",new De(xx(M,h),4,!0)),M.setAttribute("fl",new De(yx(M,h),2,!0));let S=Vf(h,M,De),I=await createImageBitmap(new Blob([u.slice(x+h.at+h.bin,x+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),U=new Je(I);U.flipY=!1,U.colorSpace=zn,U.anisotropy=4,U.generateMipmaps=!0,U.minFilter=vi,U.needsUpdate=!0,e[o||h.id]={h,g:M,t:U,face:S},n=n||fx(h.joints),p&&p(Object.keys(e).length/A.length)}return A}let r=await s(i,"",t),a=mh+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,c="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,o,p){let m=Object.assign({},l.U,{uK:{value:o},uLn:{value:p}});return new Re({uniforms:m,vertexShader:a,fragmentShader:c,side:p?Fe:Be})},has:l=>!!e[l],add:(l,o)=>s(l,o),drop(l){let o=e[l];o&&(o.g.dispose(),o.t.dispose(),delete e[l])},make(l){let{h:o,g:p,t:m,face:u}=e[l],d=o.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(d,ii,ki,o.joints,o.h):null,A=Array.from({length:dl*3},()=>new Xt),x=new Float32Array(dl*12),h=Array.from({length:4},()=>new Xt(0,0,0,.112)),v=[new Xt,new Xt],w=(z,k)=>{let W=ii.indexOf(z)*12,X=o.joints[z],Q=x,Z=P=>Q[W+P*4]*X[0]+Q[W+P*4+1]*X[1]+Q[W+P*4+2]*X[2]+Q[W+P*4+3];k.x=Z(0),k.y=Z(1),k.z=Z(2)},b=Object.assign({map:{value:m},uB:{value:A},uLo:{value:new st(...o.lo)},uSz:{value:new st(...o.hi.map((z,k)=>z-o.lo[k]))},uSw:{value:new st},uAt:{value:new st},uGr:{value:0},uWf:{value:0},uLm:{value:new st},uMo:{value:new Xt},uSm:{value:new st},uCm:{value:new st},uCt:{value:new st},uMu:{value:Array.from({length:8},()=>new Xt(0,0,0,0))},uTeam:{value:new st(1,1,1)},uFlu:{value:new Xt(...ph[d]||ph.rina)},uFlk:{value:0},uH:{value:o.h},uBr:{value:new Xt},uSoft:{value:o.soft||0},uMir:{value:new st},uLg:{value:h},uFw:{value:new Xt(0,1,0,0)},uFa:{value:new st},uTo:{value:v}},gx),M=z=>new Re(Object.assign({uniforms:b},z)),y=new Rn,f=new nn;for(let z in p.attributes)f.setAttribute(z,p.attributes[z]);f.setIndex(p.index),f.setDrawRange(0,o.nl);let _=new Ce(p,M({vertexShader:Wf,fragmentShader:Xf,side:Be})),E=new Ce(f,M({vertexShader:px,fragmentShader:mx,side:Fe}));for(let z of[_,E])z.frustumCulled=!1,y.add(z);_.renderOrder=1,E.renderOrder=2;let S=new Ce(p,M({vertexShader:Wf,fragmentShader:Xf,side:Be,defines:{MIR:1},depthWrite:!1,depthFunc:Is,blending:io,blendSrc:oo,blendDst:ao,blendSrcAlpha:so,blendDstAlpha:ro}));S.frustumCulled=!1,S.renderOrder=.5,S.visible=!1,y.add(S);let I=new st,U=new st,O=new st,G=null,F=0;return{id:d,G:y,body:_,mir:S,face:u,h:o.h*(g?globalThis.LightPeople.legs(d,o.joints,o.h):1),bare:o.bare||0,tris:(o.ni+o.nl)/3,line:E,U:b,bone:(z,k)=>{let W=ii.indexOf(z)*12,X=o.joints[z],Q=x,Z=P=>(Q[W+P*4]*X[0]+Q[W+P*4+1]*X[1]+Q[W+P*4+2]*X[2]+Q[W+P*4+3])*o.h;return(k||new st).set(Z(0),Z(1),Z(2)).add(b.uAt.value)},set(z,k,W){let X=W.weight;{let H=ph[d];if(H){let j=Math.min(1,.45*(W.ef||0)+.7*(W.tire||0))*H[4];b.uFlk.value+=(j-b.uFlk.value)*Math.min(1,(W.dt||0)/H[5])}}n(z,{open:!1,br:(W.br||0)-.3+(X&&X.br||0)},x),g&&g(x);for(let H=0;H<dl*3;H++)A[H].fromArray(x,H*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((H,j)=>w(H,h[j])),w("spine",v[0]),w("upperChest",v[1]),b.uAt.value.set(k[0],k[1],k[2]);{let H=W.bb||0,j=W.ex||0;b.uBr.value.set(.009*H,.02*H,.0042*H-.003*j,.0035*H)}if(u?(b.uMo.value.set(1,0,0,0),W.near===!1?u.skip=1:(u.drive({ef:W.ef||0,tire:W.tire||0,mouth:W.mouth,joy:W.smile,grit:W.grit||0,wow:W.wow||0,blink:W.lid===void 0?W.blink:W.lid},u.skip?0:Math.min(.05,W.dt||0)),u.skip=0)):b.uMo.value.set((W.blink||0)*o.mo,(W.mouth||0)*o.mo,(W.smile||0)*o.mo,(W.fight||0)*o.mo),X){b.uSm.value.fromArray(X.hair.out[0]),b.uSw.value.fromArray(X.hair.out[1]),b.uCm.value.fromArray(X.cloth.out[0]),b.uCt.value.fromArray(X.cloth.out[1]),X.mu.forEach((H,j)=>b.uMu.value[j].fromArray(H)),b.uFw.value.fromArray(X.flow),b.uFa.value.fromArray(X.flap);return}let Q=Math.min(.05,W.dt||0),Z=z.pel[1];if(G!=null&&Q){let H=(Z-G)/Q;O.set(0,-(H-F)*.012,0),F+=(H-F)*Math.min(1,Q*20)}else O.set(0,0,0);G=Z,O.y=Math.max(-.12,Math.min(.12,O.y-F*.05));let P=W.wind||[0,0,0];O.x+=P[0],O.y+=P[1],O.z+=P[2],U.addScaledVector(O.sub(I).multiplyScalar(130).addScaledVector(U,-12),Q),I.addScaledVector(U,Q),I.length()>.6&&I.setLength(.6),b.uSw.value.copy(I),b.uSm.value.copy(I).multiplyScalar(.39),b.uSm.value.y-=.03*Math.hypot(I.x,I.z),b.uSw.value.y-=.12*Math.hypot(I.x,I.z),b.uCm.value.copy(b.uSm.value),b.uCt.value.copy(b.uSw.value)}}}}}var gA=Tn(kr()),vA=Tn(qf()),xA=Tn(Qf());var _x=[[0,"frontM","\u307E\u3086\u306E\u5185\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5185\u304C\u308F\uFF09","\u5FC3\u914D\u3001\u3055\u3073\u3057\u3055","1"],[1,"frontL","\u307E\u3086\u306E\u5916\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u304A\u3069\u308D\u304D","2"],[2,"corr","\u307E\u3086\u3092\u5BC4\u305B\u308B","\u76BA\u7709\u7B4B","\u96C6\u4E2D\u3001\u6012\u308A\u3001\u75DB\u307F","4"],[3,"proc","\u307E\u3086\u306E\u9593\u3092\u4E0B\u3052\u308B","\u9F3B\u6839\u7B4B","\u306B\u3089\u3080","4\u30FB9"],[4,"lev","\u76EE\u3092\u898B\u3072\u3089\u304F","\u4E0A\u307E\u3076\u305F\u3092\u4E0A\u3052\u308B\u7B4B","\u304A\u3069\u308D\u304D\u3001\u6C17\u3065\u304D","5"],[5,"palp","\u307E\u3076\u305F\u306B\u529B\u3092\u5165\u308C\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3076\u305F\uFF09","\u76EE\u3092\u7D30\u3081\u308B","7"],[6,"orb","\u307B\u304A\u3092\u4E0A\u3052\u3066\u76EE\u3092\u7D30\u3081\u308B","\u773C\u8F2A\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u7B11\u3063\u305F\u76EE","6"],[7,"shut","\u76EE\u3092\u3068\u3058\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3070\u305F\u304D\uFF09","\u307E\u3070\u305F\u304D\u3001\u306D\u3080\u3044","43\u30FB45"],[8,"nas","\u9F3B\u306B\u3057\u308F\u3092\u5BC4\u305B\u308B","\u4E0A\u5507\u9F3B\u7FFC\u6319\u7B4B","\u3044\u3084\u306A\u6C17\u6301\u3061","9"],[9,"levL","\u4E0A\u304F\u3061\u3073\u308B\u3092\u4E0A\u3052\u308B","\u4E0A\u5507\u6319\u7B4B","\u6B6F\u3092\u898B\u305B\u308B","10"],[10,"zygm","\u4E0A\u304F\u3061\u3073\u308B\u306E\u6A2A\u3092\u5F15\u304F","\u5C0F\u982C\u9AA8\u7B4B","\u6CE3\u304D\u305D\u3046\u306A\u53E3","11"],[11,"zyg","\u53E3\u306E\u89D2\u3092\u5F15\u304D\u4E0A\u3052\u308B","\u5927\u982C\u9AA8\u7B4B","\u307B\u307B\u3048\u307F","12"],[12,"can","\u53E3\u306E\u89D2\u3060\u3051\u4E0A\u3052\u308B","\u53E3\u89D2\u6319\u7B4B","\u3044\u305F\u305A\u3089\u306A\u53E3","13"],[13,"bucc","\u53E3\u306E\u89D2\u3092\u6A2A\u3078\u304A\u3057\u3053\u3080","\u982C\u7B4B","\u304C\u307E\u3093\u3001\u3048\u304F\u307C","14"],[14,"dep","\u53E3\u306E\u89D2\u3092\u4E0B\u3052\u308B","\u53E3\u89D2\u4E0B\u5236\u7B4B","\u3055\u3073\u3057\u3055","15"],[15,"depL","\u4E0B\u304F\u3061\u3073\u308B\u3092\u4E0B\u3052\u308B","\u4E0B\u5507\u4E0B\u5236\u7B4B","\u4E0B\u306E\u6B6F\u3092\u898B\u305B\u308B","16"],[16,"ment","\u3042\u3054\u306E\u5148\u3092\u304A\u3057\u4E0A\u3052\u308B","\u304A\u3068\u304C\u3044\u7B4B","\u6CE3\u304F\u306E\u3092\u3053\u3089\u3048\u308B","17"],[17,"puck","\u53E3\u3092\u3059\u307C\u3081\u308B","\u53E3\u8F2A\u7B4B\uFF08\u3059\u307C\u3081\u308B\uFF09","\u3059\u306D\u308B\u3001\u8003\u3048\u308B","18"],[18,"ris","\u53E3\u3092\u6A2A\u306B\u5F15\u304F","\u7B11\u7B4B","\u3053\u308F\u3044\u3001\u5BD2\u3044","20"],[19,"press","\u304F\u3061\u3073\u308B\u3092\u7D50\u3076","\u53E3\u8F2A\u7B4B\uFF08\u3057\u3081\u308B\uFF09","\u8A00\u308F\u306A\u3044\u3067\u304A\u304F","23\u30FB24"],[20,"part","\u53E3\u3082\u3068\u3092\u3086\u308B\u3081\u308B","\u53E3\u8F2A\u7B4B\u306E\u529B\u3092\u306C\u304F","\u307B\u3063\u3068\u3059\u308B","25"],[21,"jaw","\u3042\u3054\u3092\u4E0B\u3052\u308B","\u984E\u4E8C\u8179\u7B4B\u306A\u3069","\u53E3\u3092\u3042\u3051\u308B","26\u30FB27"],[22,"mass","\u6B6F\u3092\u304B\u307F\u3057\u3081\u308B","\u54AC\u7B4B","\u529B\u3092\u51FA\u3059","31"],[23,"puff","\u307B\u304A\u3092\u3075\u304F\u3089\u307E\u305B\u308B","\u982C\u7B4B\uFF08\u3075\u304F\u3089\u3080\uFF09","\u3080\u304F\u308C\u308B","34"],[24,"eyeX","\u76EE\u3092\u6A2A\u3078\u52D5\u304B\u3059","\u5916\u76F4\u7B4B\u30FB\u5185\u76F4\u7B4B","\u76EE\u3092\u305D\u3089\u3059","61\u30FB62"],[25,"eyeU","\u76EE\u3092\u4E0A\u3078\u52D5\u304B\u3059","\u4E0A\u76F4\u7B4B","\u601D\u3044\u51FA\u3059","63"],[26,"eyeD","\u76EE\u3092\u4E0B\u3078\u52D5\u304B\u3059","\u4E0B\u76F4\u7B4B","\u3066\u308C\u308B","64"],[27,"pupL","\u77B3\u5B54\u304C\u5927\u304D\u304F\u306A\u308B","\u77B3\u5B54\u6563\u5927\u7B4B","\u597D\u304D\u306A\u7269\u3001\u6697\u3044\u6240\u3001\u3053\u308F\u3044",""],[28,"pupS","\u77B3\u5B54\u304C\u5C0F\u3055\u304F\u306A\u308B","\u77B3\u5B54\u62EC\u7D04\u7B4B","\u307E\u3076\u3057\u3044\u3001\u304A\u3069\u308D\u304D",""],[32,"neckX","\u9996\u3092\u307E\u308F\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B","\u9854\u3092\u305D\u3089\u3059","51\u30FB52"],[33,"neckZ","\u9996\u3092\u304B\u305F\u3080\u3051\u308B","\u659C\u89D2\u7B4B","\u3075\u3057\u304E\u306B\u601D\u3046","55\u30FB56"],[34,"neckD","\u3046\u3064\u3080\u304F","\u9838\u9577\u7B4B","\u843D\u3061\u3053\u3080","54"],[35,"neckU","\u4E0A\u3092\u5411\u304F","\u677F\u72B6\u7B4B","\u307B\u3063\u3068\u3059\u308B","53"],[36,"neckF","\u9996\u3092\u524D\u3078\u51FA\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B\uFF08\u4E21\u304C\u308F\uFF09","\u306E\u305E\u304F","57"],[40,"trap","\u80A9\u3092\u3059\u304F\u3081\u308B","\u50E7\u5E3D\u7B4B\uFF08\u4E0A\uFF09","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[41,"rhom","\u80A9\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u83F1\u5F62\u7B4B\u30FB\u50E7\u5E3D\u7B4B\uFF08\u4E2D\uFF09","\u80F8\u3092\u306F\u308B",""],[42,"pecm","\u80A9\u3092\u524D\u3078\u4E38\u3081\u308B","\u5C0F\u80F8\u7B4B","\u3061\u3062\u3053\u307E\u308B",""],[43,"delF","\u8155\u3092\u524D\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u524D\uFF09","\u624B\u3092\u306E\u3070\u3059",""],[44,"delS","\u8155\u3092\u6A2A\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u6A2A\uFF09","\u5E83\u3052\u308B",""],[45,"delB","\u8155\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u4E09\u89D2\u7B4B\uFF08\u5F8C\u308D\uFF09","\u8D70\u308B\u8155",""],[48,"bic","\u3072\u3058\u3092\u66F2\u3052\u308B","\u4E0A\u8155\u4E8C\u982D\u7B4B","",""],[49,"tri","\u3072\u3058\u3092\u306E\u3070\u3059","\u4E0A\u8155\u4E09\u982D\u7B4B","",""],[50,"fore","\u624B\u9996\u3092\u66F2\u3052\u308B","\u524D\u8155\u306E\u7B4B","",""],[51,"grip","\u624B\u3092\u306B\u304E\u308B","\u6307\u3092\u66F2\u3052\u308B\u7B4B","\u304C\u307E\u3093",""],[52,"spread","\u624B\u3092\u3072\u3089\u304F","\u6307\u3092\u306E\u3070\u3059\u7B4B","\u304A\u3069\u308D\u304D",""],[56,"back","\u80CC\u3059\u3058\u3092\u306E\u3070\u3059","\u810A\u67F1\u8D77\u7ACB\u7B4B","",""],[57,"abs","\u80CC\u4E2D\u3092\u4E38\u3081\u308B","\u8179\u76F4\u7B4B","",""],[58,"obl","\u4F53\u3092\u3072\u306D\u308B","\u8179\u659C\u7B4B","",""],[60,"dia","\u606F\u3092\u5438\u3046","\u6A2A\u9694\u819C","\u606F",""],[61,"rib","\u80F8\u3067\u5927\u304D\u304F\u606F\u3092\u3059\u308B","\u808B\u9593\u7B4B","\u606F\u304C\u4E0A\u304C\u308B",""],[62,"out","\u606F\u3092\u306F\u304F","\u8179\u6A2A\u7B4B","\u305F\u3081\u606F",""],[64,"glut","\u3057\u308A","\u5927\u81C0\u7B4B","",""],[65,"quad","\u524D\u3082\u3082","\u5927\u817F\u56DB\u982D\u7B4B","",""],[66,"ham","\u3082\u3082\u88CF","\u30CF\u30E0\u30B9\u30C8\u30EA\u30F3\u30B0\u30B9","",""],[67,"calf","\u3075\u304F\u3089\u306F\u304E","\u4E0B\u817F\u4E09\u982D\u7B4B","",""],[68,"shin","\u3059\u306D","\u524D\u811B\u9AA8\u7B4B","",""],[69,"psoas","\u8170\u306E\u524D","\u8178\u8170\u7B4B","",""],[72,"blush","\u307B\u304A\u304C\u8D64\u304F\u306A\u308B","\u8840\u306E\u3081\u3050\u308A","\u3066\u308C\u308B",""],[73,"shake","\u3075\u308B\u3048\u308B","","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[75,"glint","\u76EE\u306E\u5149\u304C\u3075\u3048\u308B","","\u3046\u308C\u3057\u3044\u3001\u5E0C\u671B",""],[76,"dull","\u76EE\u306E\u5149\u304C\u3078\u308B","","\u3064\u304B\u308C\u305F\u3001\u5FC3\u304C\u306F\u306A\u308C\u308B",""],[74,"tear","\u306A\u307F\u3060\u304C\u51FA\u308B","\u6D99\u817A","0.5\u307E\u3067\u306F\u76EE\u306B\u305F\u307E\u308A\u3001\u305D\u306E\u5148\u306F\u3001\u307B\u304A\u3092\u6D41\u308C\u308B",""]],gh=_x.map(([i,t,e,n,s,r])=>({no:i,id:t,name:e,muscle:n,use:s,au:r})),Xs=80,jf=32,jt=Object.fromEntries(gh.map(i=>[i.id,i.no]));var rs=()=>({L:new Float32Array(Xs),R:new Float32Array(Xs)});var Ne=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),on=(i,t,e)=>(e=Ne((e-i)/(t-i)),e*e*(3-2*e)),ce=(i,t)=>Math.exp(-i*i/(2*t*t)),zi=.001,vl=1.38627,xl=-.02471,zr=64,yl=.03,Yt=Object.fromEntries(Object.entries(jt).filter(([,i])=>i<jf)),Gr=[Yt.frontM,Yt.frontL,Yt.corr,Yt.proc,Yt.palp,Yt.orb,Yt.nas,Yt.levL,Yt.zygm,Yt.zyg,Yt.can,Yt.bucc,Yt.dep,Yt.depL,Yt.ment,Yt.puck,Yt.ris,Yt.press,Yt.part,Yt.jaw,Yt.mass,Yt.puff],Mi=Gr.length;function Mx(i){let{ex:t,ey:e,ew:n,eh:s,bi:r,bo:a,by:c,mx:l,my:o}=i,p=a-r,m=(h,v)=>v===2?1:ce(h-c,.01),u=h=>1-on(r+p*.12,r+p*.78,h),d=h=>on(r+p*.25,r+p*.8,h)*(1-on(a,a+.012,h)*.5),g=(h,v,w=.0085)=>ce(h-l,w)*ce(v-o,w),A=(h,v)=>(1-on(l*.9,l*1.9,h))*ce(v-o,.008),x=(h,v)=>ce(h-t,n*.8)*ce(v-(e-s),.006);return{frontM:(h,v,w)=>[0,8.8*m(v,w)*u(h),0],frontL:(h,v,w)=>[0,6.4*m(v,w)*d(h)+2.2*m(v,w)*u(h)*(w===2?1:.6),0],corr:(h,v,w)=>[-4.6*m(v,w)*u(h)*on(.002,.014,h),-6.3*m(v,w)*u(h)+1*m(v,w)*d(h),.7*ce(h-.01,.006)*ce(v-c+.004,.007)],proc:(h,v,w)=>[0,-3.4*m(v,w)*u(h)-1.6*ce(h,.01)*ce(v-c+.01,.007),.5*ce(h,.006)*ce(v-e-.01,.006)],palp:(h,v,w)=>[0,w===2?-.6:3.6*x(h,v),0],orb:(h,v,w)=>{let b=ce(h-t-.002,.019)*ce(v-(e-s-.012),.01);return w===2?[0,-.9,0]:[-.5*b,5.2*x(h,v)+3.4*b,1.9*b]},nas:(h,v,w)=>[0,(w===2?-1.8*u(h):0)+3*ce(h-.01,.007)*ce(v-1.407,.01)+2.4*ce(h-l*.6,.007)*ce(v-o-.004,.005),.8*ce(h-.008,.005)*ce(v-1.425,.008)],levL:(h,v,w,b)=>[b[0]*.4,b[1]*.95+1.4*ce(h-.016,.009)*ce(v-o-.012,.008),b[2]*.6],zygm:(h,v)=>[1.6*g(h,v,.007),2.6*ce(h-l*.75,.006)*ce(v-o-.002,.006),0],zyg:(h,v)=>{let w=ce(h-l,.0072+.18*l)*ce(v-o,.0085),b=ce(h-.034,.013)*ce(v-1.402,.011);return[5.6*w+.8*b,5.2*w-.3*ce(h,l*.55)*ce(v-o,.007)+2.6*b,-.6*w+1.5*b]},can:(h,v)=>{let w=g(h,v,.0065);return[.6*w,4.8*w,0]},bucc:(h,v)=>{let w=g(h,v,.0065);return[2.6*w,.3*w,-1.6*w]},dep:(h,v)=>{let w=g(h,v,.008);return[1*w,-5.8*w+1*ce(h,l*.55)*ce(v-o,.007),0]},depL:(h,v,w,b,M)=>[M[0]*.3,M[1]*.45,M[2]*.45],ment:(h,v)=>[0,2.8*ce(h,.013)*ce(v-o+.012,.008)+1.9*ce(h,l*.6)*ce(v-o+.001,.0045),1*ce(h,.01)*ce(v-o+.012,.007)],puck:(h,v)=>{let w=A(h,v);return[-h*1e3*.42*w,-(v-o)*1e3*.1*w,3*w]},ris:(h,v)=>{let w=g(h,v,.0085);return[5.4*w,-.4*w,-.8*w]},press:(h,v)=>{let w=A(h,v);return[-h*1e3*.05*w,-(v-o)*1e3*.42*w,-1*w]},part:(h,v,w,b,M)=>[0,b[1]*.26+M[1]*.2,M[2]*.2],jaw:(h,v,w,b,M)=>{let y=on(o-.004,o-.028,v)*(1-on(.04,.068,h));return[M[0]*.35+b[0]*.2,Math.min(M[1]*1.12,-7*y)+b[1]*.22,M[2]*.95-.9*y]},mass:(h,v)=>{let w=ce(h-.052,.01)*ce(v-o-.004,.013),b=A(h,v);return[1.1*w,-(v-o)*1e3*.25*b,.6*w]},puff:(h,v)=>{let w=ce(h-.036,.018)*ce(v-o-.007,.017);return[3.4*w,.4*w,3*w]}}}var _l=(i,t,e,n,s)=>Math.abs(i.getX(t)*255-e)+Math.abs(i.getY(t)*255-n)+Math.abs(i.getZ(t)*255-s)<9,Hr=(i,t,e,n)=>i.includes(t)?i.replaceAll(t,e):(console.warn("muscle/skin.js: \u898B\u3064\u304B\u3089\u306A\u3044\u6240",n),i);function Jf(i){let t=[];i.root.traverse(tt=>{tt.isMesh&&tt.geometry.attributes.mb&&/uniform vec4 uMo/.test(tt.material.vertexShader||"")&&t.push(tt)});let e=t.find(tt=>/vec3 mime\(\)/.test(tt.material.vertexShader)&&!tt.material.transparent),n=e&&e.material.uniforms;if(!n||!n.uHead)return null;let s=n.uHead.value,r=n.uLo.value,a=n.uSz.value,c=n.uAtF.value,l=e.geometry.attributes,o=[],p=new Map,m=(tt,At)=>{let L=tt.position.array,ct=At*3;return`${L[ct]},${L[ct+1]},${L[ct+2]},${tt.glow.array[At]},${tt.shade.array[ct+1]}`},u=(tt,At)=>{if(Math.round(tt.si.getX(At))!==5||tt.sway.getX(At)>.004)return-1;let L=_l(tt.shade,At,240,176,164)?0:_l(tt.shade,At,255,255,255)?1:_l(tt.shade,At,220,211,220)?3:_l(tt.shade,At,200,154,154)?4:-1;if(L<0)return-1;let ct=(r.z+tt.position.getZ(At)*a.z-xl)/s+xl,Et=(r.y+tt.position.getY(At)*a.y-vl)/s+vl;return ct<-.045||Et<1.335?-1:L===1&&Et>1.468?2:L},d=tt=>{let At=tt.position.count,L=new Float32Array(At).fill(-1);for(let ct=0;ct<At;ct++){let Et=u(tt,ct);if(Et<0)continue;let Bt=m(tt,ct),xt=p.get(Bt);if(xt===void 0){xt=o.length,p.set(Bt,xt);let se=Ht=>[Ht.getX(ct)*yl/s,Ht.getY(ct)*yl/s,Ht.getZ(ct)*yl/s];o.push({k:Et,x:(r.x+tt.position.getX(ct)*a.x)/s,y:(r.y+tt.position.getY(ct)*a.y-vl)/s+vl,z:(r.z+tt.position.getZ(ct)*a.z-xl)/s+xl,b:se(tt.mb),a:se(tt.ma),nz:tt.normal.getZ(ct)})}L[ct]=xt}return L},g=new Map;for(let tt of t)g.has(tt.geometry)||g.set(tt.geometry,d(tt.geometry.attributes));for(let[tt,At]of g)tt.setAttribute("fid",new De(At,1));let A=(tt,At=()=>!0)=>o.filter(L=>L.k===tt&&L.x>.004&&At(L)),x=(tt,At)=>[Math.min(...tt.map(L=>L[At])),Math.max(...tt.map(L=>L[At]))],h=A(3),v=A(2),[w,b]=x(h,"x"),[M,y]=x(h,"y"),[f,_]=x(v,"x"),E=v.filter(tt=>tt.x<f+(_-f)*.7),S=A(0,tt=>Math.abs(tt.y-c.x)<.006&&Math.abs(tt.a[1])<.0022&&tt.a[0]>.0018),I=S.length?S.reduce((tt,At)=>tt+At.x,0)/S.length:.015,U={ex:(w+b)/2,ew:(b-w)/2,ey:(M+y)/2,eh:(y-M)/2,bi:f,bo:_,by:E.reduce((tt,At)=>tt+At.y,0)/E.length,mx:I,my:c.x+6e-4},O=Mx(U),G=o.filter(tt=>tt.k===0&&tt.z>-.02&&tt.nz>.15),F=(tt,At)=>{let L=0,ct=0;for(let Et of G){let Bt=(Et.x-tt)**2+(Et.y-At)**2+9e-6,xt=1/(Bt*Bt);L+=xt*Et.z,ct+=xt}return L/ct},z=.005,k=o.length,W=new Float32Array(k*Mi*3),X=new Float32Array(k),Q=new Uint8Array(k),Z=new Float32Array(k*3),P=new Float32Array(k*3),R=new Float32Array(k),N=(n.uSeam.value.x||U.ey-.0116)-.0024;o.forEach((tt,At)=>{let L=Math.abs(tt.x),ct=tt.x<0?-1:1,Et=on(-.045,-.005,tt.z),Bt=tt.k===0||tt.k===4;Q[At]=ct<0?1:0,X[At]=.5*(1-on(0,.004,L));let xt=Bt&&tt.a[1]>0?tt.a.map((nt,_t)=>nt*(_t?1:ct)/zi):[0,0,0],se=Bt&&tt.a[1]<0?tt.a.map((nt,_t)=>nt*(_t?1:ct)/zi):[0,0,0];if(Bt&&Math.abs(tt.a[1])<.0022)for(let nt=0;nt<3;nt++)se[nt]=tt.a[nt]*(nt?1:ct)/zi;let Ht=0,Ot=0;tt.z>.005&&tt.k!==3&&(Ht=Ne((F(L+z,tt.y)-F(L-z,tt.y))/(2*z),-1.4,1.4),Ot=Ne((F(L,tt.y+z)-F(L,tt.y-z))/(2*z),-1.2,1.2)),Gr.forEach((nt,_t)=>{if(tt.k===3)return;let gt=Object.keys(Yt).find(mt=>Yt[mt]===nt);if(tt.k===1&&gt!=="palp"&&gt!=="orb")return;let Ct=O[gt](L,tt.y,tt.k,xt,se),Mt=(At*Mi+_t)*3,ht=tt.k!==4&&!["jaw","depL","levL","part"].includes(gt);W[Mt]=Ct[0]*zi*Et,W[Mt+1]=Ct[1]*zi*Et,W[Mt+2]=(Ct[2]*zi+(ht?Ht*Ct[0]*zi+Ot*Ct[1]*zi:0))*Et});let B=tt.b[1]<=0?Z:P;for(let nt=0;nt<3;nt++)B[At*3+nt]=tt.b[nt];let T=(L-U.ex)/U.ew;R[At]=tt.k===0||tt.k===1?Math.max(0,1-T*T*.9)*(tt.b[1]<-.001?Ne(-tt.b[1]/.012):tt.k===1?1:tt.y<N+.006?on(N-.014,N-.001,tt.y):0):0});let H=Math.ceil(k/zr),j=new Float32Array(zr*H*4),q=new Ii(j,zr,H,Mn,rn);q.magFilter=q.minFilter=Ae,q.needsUpdate=!0;let $={uFmT:{value:q},uFmLid:{value:0},uFmArc:{value:new le},uFmGap:{value:new st},uFmFur:{value:new Xt},uFmSm:{value:new Xt},uFmTear:{value:new st},uFmIris:{value:new st},uFmSee:{value:0},uFmHeat:{value:new ae("#ff5a3c")}},D=`attribute float fid;uniform highp sampler2D uFmT;uniform float uFmLid;vec4 mus4(){if(fid<0.)return vec4(0.);int i=int(fid+.5);return texelFetch(uFmT,ivec2(i%${zr},i/${zr}),0);}
`,at="(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)",et="(uLo.x+position.x*uSz.x<0.?uFmLid:uMo.x)";for(let tt of t){let At=tt.material,L=At.vertexShader,ct=At.fragmentShader,Et=/vec3 mime\(\)/.test(L),Bt=tt===e||Et&&tt.material.transparent;if(L=Hr(L,at,"mus4().xyz","\u9854\u306E\u70B9"),Et&&(L=L.replace(/vec3 mime\(\)\{/,`vec3 mime(){return vec3(0.);}
vec3 mimeOld(){`),L=Hr(L,"smoothstep(.021,.029,uMo.x)",`smoothstep(.021,.029,${et})`,"\u76EE\u306E\u7389"),L=L.replace(/float k=max\(uMo\.z,uMo\.y\)\/\.03/,"float k=uFmGap.y").replace(/vMo=vec3\(o\.x,k,[^;]*;/,"vMo=vec3(o.x,k,o.y-uFmGap.x+x2*uFmGap.z);"),L="uniform vec3 uFmGap;varying float vHot;"+L.replace(/void main\(\)\{/,"void main(){vHot=mus4().w;")),At.vertexShader=D+L,Bt){ct=Hr(ct,"vec3 b=t.rgb,","vec3 b=vGw>.1&&vGw<.14?wet(iris(t.rgb)):vGw>.04&&vGw<.055?wet(t.rgb):t.rgb,","\u77B3"),ct=ct.replace(/void main\(\)\{/,wx(U)+"void main(){"),ct=ct.replace(/void main\(\)\{/,`float lidM(){return vH.x<0.?uFmLid:uMo.x;}
void main(){`);let xt=ct.indexOf("void main(){");ct=ct.slice(0,xt)+ct.slice(xt).replaceAll("uMo.x","lidM()"),ct=Hr(ct,"lidM()/.03)+.0010)discard","lidM()/.03)+.0010+(vH.x<0.?uFmArc.y:uFmArc.x)*max(0.,1.-u*u*.9))discard","\u307E\u3076\u305F\u306E\u7DDA"),ct=Hr(ct,"vec2 q=vec2(a-uChkS.x",bx(U)+"vec2 q=vec2(a-uChkS.x","\u3057\u308F"),ct="uniform float uFmLid,uFmSee;uniform vec2 uFmArc;uniform vec4 uFmFur,uFmSm;uniform vec3 uFmHeat,uFmTear,uFmIris;varying float vHot;"+ct,ct=ct.replace(/gl_FragColor=vec4\(fogged\(clamp\(c,0\.,1\.\),vP\),1\.\);/,"if(uFmSee>.01&&eye<.5)c=mix(c,mix(c*uFmHeat*1.25,uFmHeat,.35),uFmSee*.62*smoothstep(.04,1.,vHot));$&")}else{let xt=ct.indexOf("void main(){");ct=ct.slice(0,xt).replace("uniform vec4 uMo;","uniform vec4 uMo;uniform float uFmLid;")+ct.slice(xt).replaceAll("uMo.x","(vH.x<0.?uFmLid:uMo.x)")}At.fragmentShader=ct,Object.assign(At.uniforms,$),At.needsUpdate=!0}let V=tt=>{let At=0,L=9;return o.forEach((ct,Et)=>{if(ct.k!==4&&ct.k!==0||ct.a[1]<.003||Math.abs(ct.y-rt)>.012||ct.z<.055)return;let Bt=ct.y-rt+Math.max(0,Math.abs(ct.x-tt)-.0012)*6;Bt<L&&(L=Bt,At=Et)}),At},rt=c.x,J=V(0),it=V(I*.68),dt=new Float32Array(Mi*2),vt=Gr.map(tt=>(tt===Yt.jaw||tt===Yt.part,1)),ft=[0,0],Tt={marks:U,points:k,V:$,move(tt,At={}){let L=Ne(At.blink||0),ct=Math.max(tt.L[Yt.jaw],tt.R[Yt.jaw]),Et=[0,0],Bt=[0,0],xt=[0,0];Gr.forEach((Mt,ht)=>{dt[ht]=tt.L[Mt]*vt[ht],dt[ht+Mi]=tt.R[Mt]*vt[ht]});for(let Mt=0;Mt<2;Mt++){let ht=Mt?tt.R:tt.L,mt=ht[Yt.orb],Lt=Ne(ht[Yt.shut]+.3*mt+.17*ht[Yt.palp]+.1*ht[Yt.nas]+.1*ht[Yt.corr]-.12*ht[Yt.lev]),Ut=Lt+(1-Lt)*on(.64,.8,Lt),Y=Ne(Math.max(Ut,L+Ut*(1-L)),0,1);ft[Mt]=Y,Bt[Mt]=Y-.14*ht[Yt.lev]*(1-Y)*(1-.6*mt),xt[Mt]=Y,Et[Mt]=mt*on(.35,1,Y)*.0125*on(.3,.9,mt)}let se=1-.85*Ne(ct*2.2);for(let Mt of[Yt.press,Yt.ment,Yt.puff]){let ht=Gr.indexOf(Mt);dt[ht]*=se,dt[ht+Mi]*=se}for(let Mt=0;Mt<k;Mt++){let ht=Q[Mt],mt=ht*Mi,Lt=Mi-mt,Ut=X[Mt],Y=Mt*4,pt=0,St=0,Rt=0,It=0;for(let Gt=0;Gt<Mi;Gt++){let Nt=dt[mt+Gt],Vt=dt[Lt+Gt];if(Nt<.003&&Vt<.003)continue;let ue=(Mt*Mi+Gt)*3,Ge=Nt*(1-Ut)+Vt*Ut,pe=Nt*(1-Ut)-Vt*Ut,Wn=W[ue],ai=W[ue+1],oi=W[ue+2];pt+=Wn*pe,St+=ai*Ge,Rt+=oi*Ge,It+=(Math.abs(Wn)+Math.abs(ai)+Math.abs(oi))*Ge}ht&&(pt=-pt);let Pt=Bt[ht],Zt=xt[ht],yt=Mt*3;pt+=Z[yt]*Pt+P[yt]*Zt,St+=Z[yt+1]*Pt+P[yt+1]*Zt+R[Mt]*Et[ht],Rt+=Z[yt+2]*Pt+P[yt+2]*Zt;let ne=At.see?It+Math.abs(Z[yt+1])*Math.abs(Bt[ht]-L):0;j[Y]=pt*s,j[Y+1]=St*s,j[Y+2]=Rt*s,j[Y+3]=ne/.005}q.needsUpdate=!0;let Ht=Math.max(tt.L[Yt.levL],tt.R[Yt.levL]),Ot=Math.max(tt.L[Yt.part],tt.R[Yt.part]),B=Ne(ct*1.1+Ht*.8+Ot*.5+.5*Math.max(tt.L[Yt.depL],tt.R[Yt.depL]));n.uMo.value.set(ft[0]*.03,0,0,0),$.uFmLid.value=ft[1]*.03,$.uFmArc.value.set(Et[0],Et[1]);let T=o[J].y+j[J*4+1]/s,nt=o[it].y+j[it*4+1]/s,_t=o[J].x,gt=o[it].x+j[it*4]/s,Ct=Ne((T-nt)/Math.max(2e-5,gt*gt-_t*_t),-40,40);$.uFmGap.value.set(T-.0026*B+Ct*_t*_t,B,Ct),n.uOpen.value=on(.06,.26,B),n.uFace.value.set(0,0,0,0),$.uFmFur.value.set(Ne((tt.L[Yt.corr]+tt.R[Yt.corr])/2),Ne((tt.L[Yt.nas]+tt.R[Yt.nas])/2),Ne((tt.L[Yt.ment]+tt.R[Yt.ment])/2)*se,0),$.uFmSm.value.set(Ne(.7*tt.L[Yt.zyg]+.6*tt.L[Yt.levL]+.5*tt.L[Yt.bucc]),Ne(.7*tt.R[Yt.zyg]+.6*tt.R[Yt.levL]+.5*tt.R[Yt.bucc]),Ne(tt.L[Yt.orb]),Ne(tt.R[Yt.orb])),$.uFmIris.value.set(Ne(Math.max(tt.L[jt.pupL],tt.R[jt.pupL])-Math.max(tt.L[jt.pupS],tt.R[jt.pupS]),-1,1),tt.L[jt.glint],tt.L[jt.dull]),$.uFmTear.value.set(tt.L[jt.tear],tt.R[jt.tear],At.t||0),$.uFmSee.value=At.see||0}},bt=0,wt=n.uMark.value.z;return Tt.iris=$.uFmIris.value,Tt.follow=(tt,At={})=>{let L=n.uGaze.value,{L:ct,R:Et}=tt,Bt=ct[Yt.eyeX]-Et[Yt.eyeX],xt=(ct[Yt.eyeU]+Et[Yt.eyeU])/2-(ct[Yt.eyeD]+Et[Yt.eyeD])/2;L.x=Ne(L.x/.0046+Bt,-1,1)*.0046,L.y=Ne(L.y/.003+xt,-1,1)*.003,Tt.move(tt,{...At,blink:Math.max(At.blink||0,n.uMo.value.x/yl)}),L.z=-.007*Ne(Math.max(ft[0],ft[1])*2-1),n.uMark.value.z!==bt&&(wt=n.uMark.value.z),bt=n.uMark.value.z=wt+.55*Math.max(ct[jt.blush],Et[jt.blush])},Tt}var bx=i=>`{float z0=0.;vec2 g=vec2(a-.0062-(y-${(i.by-.004).toFixed(4)})*.16,y-${(i.by-.003).toFixed(4)});z0+=uFmFur.x*uFmFur.x*.75*gs(g.x,.00085)*smoothstep(.0085,.0035,abs(g.y));z0+=uFmFur.y*.5*gs(y-1.4440-a*.25,.0009)*smoothstep(.009,.004,a);z0+=uFmFur.y*.35*gs(y-1.4395-a*.25,.0009)*smoothstep(.008,.004,a);
float sm=x>0.?uFmSm.x:uFmSm.y,ob=x>0.?uFmSm.z:uFmSm.w,t=(1.4035-y)/.020,nx=.0165+.0100*t+.0035*t*t+.002*sm;z0+=sm*sm*.13*gs(a-nx,.0013)*smoothstep(-.05,.25,t)*smoothstep(1.05,.6,t);
float ue=(a-${i.ex.toFixed(4)})/${(i.ew*.8).toFixed(4)};z0+=ob*.24*(1.-.7*clamp(lidM()/.03,0.,1.))*gs(y-(${(i.ey-i.eh-.0045).toFixed(4)}+ob*.0035+ue*ue*.004),.0010)*smoothstep(1.,.5,abs(ue));z0+=uFmFur.z*uFmFur.z*.40*gs(y-(${(i.my-.0098).toFixed(4)}-x*x*14.),.0011)*smoothstep(.0085,.004,a);
b*=mix(vec3(1.),vec3(.80,.55,.52),clamp(z0,0.,.85));
float tr=x>0.?uFmTear.x:uFmTear.y;if(tr>.02){float lo=${(i.ey-i.eh-.0016).toFixed(4)}+ob*.002+ue*ue*.0035,run=clamp(tr*2.-1.,0.,1.),tx=a-${(i.ex+.004).toFixed(4)}+(y-lo)*.10+.0006*sin(y*420.),ph=fract(uFmTear.z*.55+(x>0.?0.:.43)),dy=lo-.004-ph*.047,wl=.0007+.0003*sin(y*700.);
float st=run*smoothstep(wl+.0004,wl-.0002,abs(tx))*step(y,lo)*smoothstep(lo-.052*run-.004,lo-.052*run,y),q=length(vec2(tx,(y-dy)*(y>dy?.55:1.))),dr=run*smoothstep(.0023,.0018,q)*smoothstep(1.,.85,ph);
b=mix(b,vec3(.90,.96,1.),max(st*.62,dr*.88));b=mix(b,vec3(1.),dr*smoothstep(.0009,.0005,length(vec2(tx+.0006,y-dy-.0007))));}}`,wx=i=>`vec3 wet(vec3 b){float u=(abs(vH.x)-${i.ex.toFixed(4)})/${i.ew.toFixed(4)},lo=${(i.ey-.014).toFixed(4)}+u*u*.0060,tr=clamp(max(uFmTear.x,uFmTear.y)*2.,0.,1.);b=mix(b,vec3(1.,.80,.78),tr*.45*smoothstep(lo+.008,lo,vH.y));return mix(b,vec3(1.15),tr*smoothstep(.0017,.0007,abs(vH.y-lo-.0010-.0003*sin(uFmTear.z*3.+vH.x*300.))));}
vec3 iris(vec3 o){vec2 s=vec2(.0128,.0138),e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/s;float r=length(e),R=.39*(1.+uFmIris.x*(uFmIris.x>0.?.62:.52)),k=r<R?.39/R:(.39+(r-R)*(1.-.39)/(1.-R))/max(r,.001);vec2 d=e*(min(k,3.)-1.)*s*vec2(vH.x<0.?-1.:1.,1.),hx=dFdx(vH.xy),hy=dFdy(vH.xy);float de=hx.x*hy.y-hx.y*hy.x,te=max(uFmTear.x,uFmTear.y);
vec3 b=o;if(r<1.&&abs(uFmIris.x)>.01&&abs(de)>1e-14){vec2 q=vec2(d.x*hy.y-d.y*hy.x,hx.x*d.y-hx.y*d.x)/de;b=texture2D(map,vU+q.x*dFdx(vU)+q.y*dFdy(vU)).rgb;float w=smoothstep(.70,.85,min(o.r,min(o.g,o.b))),w2=smoothstep(.70,.85,min(b.r,min(b.g,b.b)));b=mix(b,o,max(w,w2));if(w2>w)b=mix(b,o,.6);}
float lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.55,.85,min(b.r,min(b.g,b.b)));b=mix(b,vec3(.30,.24,.25)+b*.12,uFmIris.z*wh*.85);b=mix(b,vec3(lu)*.72,uFmIris.z*.45);
vec2 p=vec2(vH.x<0.?-e.x:e.x,e.y);float g=max(uFmIris.y,te*.8),wv=te*.05*sin(uFmTear.z*7.+p.x*9.);b+=g*vec3(.34,.27,.20)*smoothstep(.95,.55,r)*smoothstep(.05,-.75,e.y+wv);
float sp=smoothstep(.17,.12,length((p-vec2(-.42,-.42+wv))*vec2(1.,1.15)))+smoothstep(.10,.06,length(p-vec2(.10,-.62-wv)));b=mix(b,vec3(1.),clamp(sp,0.,1.)*g);return b;}
`;var vh={calm:{name:"\u3075\u3064\u3046",use:"\u529B\u3092\u629C\u3044\u305F\u9854",a:{}},smile:{name:"\u307B\u307B\u3048\u3080",use:"\u3046\u308C\u3057\u3044\u6642\u306E\u3001\u9759\u304B\u306A\u7B11\u3044",a:{orb:.5,zyg:.7,frontL:.15,part:.1,glint:.3},t:{zyg:.1},hold:2.4},laugh:{name:"\u7B11\u3046",use:"\u58F0\u3092\u51FA\u3057\u3066\u7B11\u3046",a:{orb:1,shut:.75,zyg:1,jaw:.75,levL:.45,frontL:.45,neckU:.25,trap:.2,rib:.6,glint:.3},t:{zyg:.05,jaw:.12,shut:.22,neckU:.2},hold:2.2,shake:.1},polite:{name:"\u4F5C\u308A\u7B11\u3044",use:"\u76EE\u304C\u7B11\u3063\u3066\u3044\u306A\u3044",a:{zyg:.72,ris:.22,bucc:.12,lev:.05,dull:.45},on:.7,off:.4,hold:3.6},relief:{name:"\u307B\u3063\u3068\u3059\u308B",use:"\u529B\u304C\u629C\u3051\u308B",a:{frontM:.42,shut:.55,orb:.35,zyg:.42,part:.55,neckU:.2,out:.9,pupL:.2},t:{shut:.1,zyg:.45,part:.25},on:1.5,hold:2.4},shy:{name:"\u3066\u308C\u308B",use:"\u76EE\u3092\u305D\u3089\u3057\u3066\u304B\u3089\u3001\u7B11\u3044\u3092\u304A\u3055\u3048\u308B",a:{eyeD:.75,eyeX:[.7,0],orb:.4,zyg:.62,press:.45,ment:.2,frontM:.35,neckD:.5,neckX:[.55,0],blush:1,pupL:.4,glint:.4},t:{eyeD:0,eyeX:0,press:.55,zyg:.95,orb:.95,neckX:1.1,neckD:.9,blush:.6},hold:3.2},startle:{name:"\u304A\u3069\u308D\u304F",use:"\u3073\u3063\u304F\u308A\u3057\u305F\u6642",a:{frontM:.95,frontL:1,lev:1,jaw:.72,part:.4,neckU:.12,trap:.25,dia:.8,pupS:.75},t:{jaw:.08},on:.4,hold:1},joy:{name:"\u3046\u308C\u3057\u304F\u3066\u304A\u3069\u308D\u304F",use:"\u304A\u304F\u308A\u7269\u3092\u3082\u3089\u3063\u305F\u6642",a:{frontM:.7,frontL:.95,lev:.65,orb:.38,zyg:.95,jaw:.6,levL:.35,dia:.6,blush:.4,pupL:.6,glint:1},t:{orb:.35,zyg:.22,jaw:.15},on:.6,hold:2},sad:{name:"\u3055\u3073\u3057\u3044",use:"\u5225\u308C\u306E\u3042\u3068",a:{frontM:1,corr:.5,shut:.24,dep:1,ment:.45,eyeD:.5,neckD:.45,pecm:.3,dull:.5},t:{dep:.3,neckD:.5},on:1.3,hold:3.2},tears:{name:"\u306A\u307F\u3060\u3092\u3053\u3089\u3048\u308B",use:"\u304F\u3061\u3073\u308B\u3092\u7D50\u3093\u3067\u3001\u304C\u307E\u3093\u3059\u308B",a:{frontM:1,corr:.75,palp:.55,dep:.65,ment:.95,press:.65,zygm:.3,neckD:.2,trap:.25,tear:.5},t:{ment:.25,press:.35,tear:.5},shake:.12,hold:3},cry:{name:"\u6CE3\u304F",use:"\u3053\u3089\u3048\u304D\u308C\u306A\u304F\u306A\u3063\u305F\u6642",a:{frontM:1,corr:.8,palp:.6,shut:.25,dep:.8,ment:.6,zygm:.6,ris:.35,jaw:.22,part:.4,neckD:.35,trap:.4,rib:.7,blush:.5,tear:1,glint:.3},t:{jaw:.4,part:.4,tear:.7},shake:.14,hold:4},worry:{name:"\u5FC3\u914D\u3059\u308B",use:"\u3060\u3044\u3058\u3087\u3046\u3076\u304B\u306A",a:{frontM:.85,corr:.55,lev:.2,part:.35,bucc:.2,neckF:.3,neckZ:[.25,0]},hold:2.6},fear:{name:"\u3053\u308F\u3044",use:"\u6025\u306B\u6697\u304F\u306A\u3063\u305F\u6642",a:{frontM:.9,frontL:.55,corr:.6,lev:.95,ris:.75,part:.5,jaw:.12,trap:.7,dia:.7,neckU:.1,pupS:.6,dull:.3},t:{ris:.15},on:.5,shake:.1,hold:2},angry:{name:"\u6012\u308B",use:"\u304C\u307E\u3093\u3067\u304D\u306A\u3044\u6642",a:{corr:1,proc:.85,lev:.15,palp:.75,press:.6,dep:.9,mass:.6,nas:.15,neckD:.12,pupS:.45},t:{press:.15},hold:2.6},sulk:{name:"\u3080\u304F\u308C\u308B",use:"\u3059\u306D\u3066\u3001\u6A2A\u3092\u5411\u304F",a:{corr:.55,frontL:.15,palp:.35,puck:.6,ment:.45,puff:.8,eyeX:[0,.9],neckX:[0,.35]},t:{puff:.3,puck:.2,eyeX:.1},hold:3},yuck:{name:"\u3044\u3084\u304C\u308B",use:"\u306B\u304C\u3044\u7269\u3092\u98DF\u3079\u305F\u6642",a:{nas:1,corr:.65,palp:.7,levL:.42,dep:.45,ment:.3,neckU:.12,neckX:[.2,0]},on:.7,hold:1.8},pain:{name:"\u75DB\u3044",use:"\u8DB3\u3092\u3072\u306D\u3063\u305F\u6642",a:{corr:.95,orb:.7,palp:.8,shut:.55,nas:.6,levL:.45,ris:.55,mass:.6,trap:.4},on:.5,hold:1.6},glare:{name:"\u307E\u3076\u3057\u3044",use:"\u65E5\u3056\u3057\u306B\u76EE\u3092\u7D30\u3081\u308B",a:{corr:.55,palp:.95,orb:.55,nas:.25,levL:.12,neckD:.2,pupS:.9},on:.5,hold:2.4},tired:{name:"\u3064\u304B\u308C\u305F",use:"\u9577\u304F\u8D70\u3063\u305F\u3042\u3068",a:{frontM:.4,shut:.42,part:.7,jaw:.24,dep:.2,neckD:.4,rib:1,pecm:.4,dull:.6},on:1.6,hold:3.4},sleepy:{name:"\u306D\u3080\u3044",use:"\u307E\u3076\u305F\u304C\u91CD\u3044",a:{shut:.68,frontL:.4,frontM:.25,part:.3,neckD:.35,neckZ:[0,.4],dull:.4},on:2,hold:3.4},focus:{name:"\u96C6\u4E2D\u3059\u308B",use:"\u7D30\u304B\u3044\u7269\u3092\u898B\u308B",a:{corr:.42,palp:.42,press:.35,neckF:.4,neckD:.12,pupS:.25},hold:3},effort:{name:"\u529B\u3092\u51FA\u3059",use:"\u5742\u3092\u304B\u3051\u4E0A\u304C\u308B",a:{corr:.95,proc:.6,palp:.6,orb:.3,mass:1,levL:.42,ris:.55,depL:.45,trap:.35,rib:.8},on:.7,shake:.1,hold:2.4},think:{name:"\u8003\u3048\u308B",use:"\u601D\u3044\u51FA\u305D\u3046\u3068\u3059\u308B",a:{eyeU:.7,eyeX:[0,.7],frontL:[.65,.1],corr:[0,.4],puck:.35,bucc:[.35,0],neckZ:[.35,0],dull:.15},t:{puck:.3},hold:3},trouble:{name:"\u3053\u307E\u3063\u3066\u7B11\u3046",use:"\u307E\u3086\u306F\u4E0B\u304C\u308A\u3001\u53E3\u306F\u7B11\u3046",a:{frontM:.95,corr:.3,orb:.3,zyg:.55,bucc:.3,part:.2,neckZ:[0,.3]},t:{zyg:.3},hold:2.6}},Ew=Object.keys(vh);var Ax=["sense","force","speed","settle","move","people","fresh"],Ml=(...i)=>Object.fromEntries(Ax.map((t,e)=>[t,i[e]])),Kf=["smile","laugh","polite","relief","joy","trouble"],Sx=["sad","tears","worry","angry","pain"],Tx={nagi:{name:"\u30CD\u30BB\u30DE",gain:.72,temper:Ml(.85,.3,.15,.2,.35,.3,.45),rest:{zyg:.1},mul:{jaw:.6,levL:.6},wait:{lev:.45,frontL:.12},say:["\u9854\u306B\u51FA\u308B\u306E\u304C\u3001\u304A\u305D\u3044","\u51FA\u308B\u524D\u306B\u3001\u76EE\u3060\u3051\u304C\u5C11\u3057\u958B\u304F","\u7B11\u3063\u3066\u3082\u3001\u53E3\u306F\u3042\u307E\u308A\u3042\u3051\u306A\u3044","\u6D88\u3048\u308B\u306E\u3082\u3001\u3086\u3063\u304F\u308A"],hurt:{first:{},then:{sad:.5,knit:.2},wait:6}},ren:{name:"\u30D3\u30E2\u30CA",gain:1.25,temper:Ml(.55,.9,.9,.85,.9,.9,.9),rest:{zyg:.28,orb:.08,frontL:.08},mul:{jaw:1.15},after:{on:Kf,s:.7,a:{eyeX:[0,.8],lev:.25,frontM:.35}},say:["\u3059\u3050\u306B\u3001\u5927\u304D\u304F\u51FA\u308B","\u53E3\u304C\u5927\u304D\u304F\u3042\u304F","\u7B11\u3063\u305F\u3042\u3068\u3001\u76F8\u624B\u3092\u3061\u3089\u3063\u3068\u898B\u308B","\u50B7\u3064\u304F\u3068\u3001\u5148\u306B\u7B11\u3046"],hurt:{first:{smile:.8},then:{sad:.35},wait:1.2}},kaya:{name:"\u30AB\u30D4\u30DE",gain:.8,temper:Ml(.6,.15,.6,.25,.75,.5,.2),rest:{press:.12},mul:{jaw:.3,levL:.3,part:.5},side:{zyg:[1.35,.55]},add:[{on:Kf,a:{press:.35,ment:.1}},{on:Sx,a:{press:.4,ment:.15,eyeX:[0,.75],neckX:[0,.35]},late:.35}],say:["\u5C0F\u3055\u304F\u3057\u304B\u51FA\u306A\u3044","\u53E3\u3092\u3080\u3059\u3093\u3067\u3001\u304A\u3055\u3048\u308B","\u7B11\u3046\u6642\u306F\u3001\u7247\u304C\u308F\u3060\u3051\u4E0A\u304C\u308B","\u3064\u3089\u3044\u6642\u306F\u3001\u76EE\u3092\u305D\u3089\u3059"],hurt:{first:{smile:.25},then:{knit:.35,sad:.3},wait:2.5}}},Zf={name:"",temper:Ml(.5,.5,.5,.5,.5,.5,.5),rest:{},say:[],hurt:{first:{},then:{sad:.4},wait:1}},Hi={smile:{zyg:.95,orb:.55},sad:{frontM:1,corr:.35,dep:.85,ment:.3,eyeD:.6,neckD:.6},knit:{corr:1,proc:.3},brow:{frontL:1,frontM:.8}},$f={A:{name:"\u3072\u304B\u3048\u3081",k:.6,top:1},B:{name:"\u81EA\u7136",k:1,top:1},C:{name:"\u5927\u304D\u3081",k:1.45,top:1.3}};function td(i,t,e="B",n=!1){let s=n?Zf:{...Zf,...Tx[i]},r=t||s.temper,a=(o,p,m)=>o+(p-o)*m,c=$f[e]||$f.B,l=(n?1:s.gain??.35+.9*r.force)*c.k;return{...s,id:i,temper:r,level:e,top:c.top,k:c.k,gain:l,eyes:1-(1-l)*.55,late:.1+1.05*Math.pow(1-r.speed,1.5),rise:.35+.5*(1-r.speed),fall:.4+2*Math.pow(1-r.settle,1.5),stay:1.2*(1-r.settle),left:.25*(1-r.settle),nod:a(.6,1.25,r.move)}}var as=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),ed=i=>Array.isArray(i)?i:[i,i],Ex=new Set(["frontM","frontL","corr","proc","lev","palp","orb","shut"]),Cx=new Set(["startle","pain","glare","effort","yuck","fear"]),Rx=new Set([jt.eyeX,jt.eyeU,jt.eyeD,jt.pupL,jt.pupS]),Lx=new Set([jt.neckX,jt.neckZ,jt.neckD,jt.neckU,jt.neckF,jt.blush,jt.tear]),nd=gh.map(i=>i.no),Ix=new Set(["tear","pupL","pupS","glint","dull"]),Px=new Set([jt.shut,jt.palp,jt.orb,jt.press,jt.puck,jt.lev,jt.blush,jt.tear,jt.pupL,jt.pupS,jt.glint,jt.dull]);function id(i,{temper:t,level:e="B",plain:n=!1}={}){let s=td(i,t,e,n),r=M=>M<24&&!Px.has(M)?s.top:1,a=rs(),c=rs(),l=rs(),o=rs(),p=new Float32Array(Xs).fill(.5),m=[],u=0,d=null,g="calm",A=(M,y,f,_)=>{for(let E in y){let S=jt[E],[I,U]=ed(y[E]),O=s.side&&!_&&s.side[E]||[1,1],G=f*(_||!s.mul?1:s.mul[E]??1);M.L[S]=Math.max(M.L[S],as(I*G*O[0],0,r(S))),M.R[S]=Math.max(M.R[S],as(U*G*O[1],0,r(S)))}},x=(M,y)=>(jt[M]>=24&&jt[M]<40?Math.min(1,.6+.4*s.gain):Ix.has(M)?1:Ex.has(M)?s.eyes:s.gain)*y;function h(M,y=1,f={}){let _=vh[M];if(!_)return;let E=Cx.has(M)?.3:1,S=f.late??s.late*E,I=(s.add||[]).filter(G=>G.on.includes(M)),U=f.hold??(_.hold||2.4)+s.stay;if(g=M,m=[],!Object.keys(_.a).length)return;let O={};for(let G in _.a)O[G]=ed(_.a[G]).map(F=>F*x(G,y));s.wait&&S>.4&&m.push({t0:u,from:0,end:S+.15,a:s.wait,d:{},on:.5,off:.5,raw:1}),m.push({t0:u,from:S,end:S+U,a:O,d:_.t||{},on:_.on||1,off:_.off||1,left:s.left,shake:_.shake||0,beat:M==="laugh"});for(let G of I)m.push({t0:u,from:S+(G.late||.1),end:S+U,a:G.a,d:{},on:1,off:1,raw:1});s.after&&s.after.on.includes(M)&&m.push({t0:u,from:S+U+.1,end:S+U+.1+s.after.s,a:s.after.a,d:{},on:.4,off:.7,raw:1})}function v(){let M=I=>{let U={};for(let O in I)for(let G in Hi[O])U[G]=Math.max(U[G]||0,Math.min(1,Hi[O][G]*I[O]*1.25*Math.sqrt(s.k)));return U},y=s.hurt,f=M(y.first),_=M(y.then),E=y.wait;g="hurt",m=[],s.wait&&m.push({t0:u,from:0,end:.9,a:s.wait,d:{},on:.5,off:1,raw:1}),Object.keys(f).length&&m.push({t0:u,from:.12,end:E+.1,a:f,d:{},on:.7,off:.6,raw:1}),m.push({t0:u,from:E,end:E+3+s.stay,a:_,d:{},on:1.4,off:1.2,left:s.left,raw:1});let S=(s.add||[]).find(I=>I.on.includes("sad"));S&&m.push({t0:u,from:E+.2,end:E+3+s.stay,a:S.a,d:{},on:1,off:1,raw:1})}function w(M){u+=M;for(let f of nd)o.L[f]=o.R[f]=0,p[f]=s.fall;let y=m.some(f=>u-f.t0>f.from&&u-f.t0<f.end&&!f.a.zyg&&(f.a.corr||f.a.dep||f.a.frontM||f.a.jaw||f.a.puck));A(o,s.rest,y?.1:1,1),d=null;for(let f of m){let _=u-f.t0;if(_<f.from)continue;let E=_>f.end;if(E&&!f.left){for(let I in f.a)p[jt[I]]=Math.min(p[jt[I]],s.fall*f.off);continue}let S=E?f.left*Math.exp(-(_-f.end)/3):1;for(let I in f.a)_<f.from+(f.d[I]||0)*(.6+s.rise*.6)||(A(o,{[I]:f.a[I]},S,f.raw),p[jt[I]]=E?s.fall*f.off:s.rise*f.on);!E&&f.shake&&(d=f)}for(let f of nd)for(let _ of["L","R"]){let E=Rx.has(f)?.09:Lx.has(f)?Math.max(.7,p[f]*1.2):p[f]*(_==="R"?1.04:1),S=4.7/E,I=l[_][f]-o[_][f],U=c[_][f]+S*I,O=Math.exp(-S*M);l[_][f]=o[_][f]+(I+U*M)*O,c[_][f]=(c[_][f]-S*U*M)*O,a[_][f]=as(l[_][f]*(f>=24?1:_==="L"?1.03:.97),0,r(f))}if(d){let f=d.beat,_=d.shake*(f?1.6:1);for(let E of["L","R"]){let S=f?Math.max(0,Math.sin(u*27)):Math.sin(u*57)*.6+Math.sin(u*83+1)*.4;if(f)a[E][jt.jaw]*=1-_*S,a[E][jt.trap]=as(a[E][jt.trap]*(1+2.5*_*S));else for(let I of[jt.ment,jt.press,jt.ris,jt.frontM,jt.palp,jt.mass])a[E][I]=as(a[E][I]*(1+_*S))}}return a}return{A:a,W:s,play:h,hurt:v,step:w,pose:(M=[0,0])=>({at:[as(M[0]+(a.L[jt.neckX]-a.R[jt.neckX])*.8,-.95,.95),as(M[1]+(a.L[jt.neckU]-a.L[jt.neckD])*.5,-.4,.4)],feel:{shrug:(a.L[jt.trap]+a.R[jt.trap])/2,tire:Math.max(a.L[jt.rib],.4*a.L[jt.out])}}),rest:()=>{m=[],g="calm"},get now(){return g},get t(){return u}}}var sd=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Dx=new Set(["frontM","frontL","corr","proc","palp","orb","shut"]),rd={knit:Hi.knit,brow:Hi.brow,sad:Hi.sad,squint:{palp:.95,corr:.35,orb:.35},tire:{frontM:.25,shut:.12,part:.45}};function ad(i,t){let e=Jf(i);if(!e)return null;let n=id(t),s=n.W,r=rs(),a=!1,c=(o,p)=>{for(let m in o){let u=jt[m],d=o[m]*p*(Dx.has(m)?s.eyes:s.gain)*((s.mul&&s.mul[m])??1),g=s.side&&s.side[m]||[1,1];r.L[u]=Math.max(r.L[u],sd(d*g[0])),r.R[u]=Math.max(r.R[u],sd(d*g[1]))}},l=(o,p)=>{let m=jt[o];r.L[m]=Math.max(r.L[m],p),r.R[m]=Math.max(r.R[m],p)};return{d:n,f:e,play:n.play,hurt:n.hurt,body(o,p,m){let u=n.pose(p||[0,0]),d=Math.abs(u.at[0]-(p?p[0]:0))+Math.abs(u.at[1]-(p?p[1]:0));return{look:p||d>.02?u.at:null,feel:{...o,shrug:Math.max(o&&o.shrug||0,u.feel.shrug,m?.45*m.shoulder:0),tire:Math.max(o&&o.tire||0,u.feel.tire)}}},step(o,p,m){m.joy&&!a&&n.play("joy"),a=!!m.joy,n.step(Math.min(o,.1));for(let d=0;d<Xs;d++)r.L[d]=n.A.L[d],r.R[d]=n.A.R[d];c(Hi.smile,m.smile*(1-.8*p.sad));for(let d in rd)p[d]>.01&&c(rd[d],p[d]);let u=m.body;u&&(l("part",.75*u.mouth),l("jaw",.3*u.mouth),l("blush",.8*u.flush)),e.follow(r,{t:m.t})}}}var _A=Tn(od()),MA=Tn(ld());var cd={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},hd={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},ud={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var fd={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},dd=(i,t)=>{let e={H:t.H};for(let n in fd[i])e[n]=+(fd[i][n]*(t[n]||1)).toFixed(4);return e};var Fx=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Bx=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],xh=i=>Fx.includes(i)?"m":Bx.includes(i)?"f":"";var pd={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Al=Object.fromEntries(Object.keys(pd).map(i=>[i,dd(xh(i),pd[i])])),md={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},yh={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},gd={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},vd={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},xd={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},yd={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},_d={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},ln={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},si=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Sl={taku:{...ln,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...si(.13,.1,.26)},sou:{...ln,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...si(.09,.06,.2)},kai:{...ln,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...si(.13,.1,.24)},nagi:{...ln,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...ln,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...ln,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...ln,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...ln,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...si(.09,.06,.2)},mio:{...ln,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...si(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...ln,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...si(.1,.07,.2)},tomo:{...ln,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...si(.08,.05,.22)},shino:{...ln,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...si(.05,.03,.16)},ritsu:{...ln,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...si(.08,.05,.16)},maki:{...ln,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...si(.14,.11,.26)}},_h={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Ys={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var qs=Math.PI*2;var Md=(i,t)=>i.map((e,n)=>e-t[n]),Nx=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Mh=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},bd=240,Tl=44,Ux=[.13,.14,.17],Ox=[.62,.65,.7];function wd(i,t,e,n,s,r){r&&(s=n,n=Ux);let a=r?.64:1,c=r?Ox:n,l=r?.16:.55,o=(u,d,g,A)=>i.line(u,d,A||n,(g||1)*a),p=t.dir([1,0,0]),m=(u,d)=>u.map((g,A)=>g+p[A]*d);for(let u of[t.rear,t.front]){let d=t.dir([0,1,0]),g=t.dir([0,0,1]),A=(x,h,v)=>u.map((w,b)=>w+(d[b]*Math.cos(x)+g[b]*Math.sin(x))*h+p[b]*v);for(let x=0;x<Tl;x++){let h=x/Tl*qs,v=(x+1)/Tl*qs;o(A(h,t.radius,0),A(v,t.radius,0),1.7),x%2===0&&o(A(h,t.radius-.045,0),A(v+qs/Tl,t.radius-.045,0),.7,c)}for(let x=0;x<10;x++){let h=t.spin+x/10*qs,v=x%2?.03:-.03;o(A(h,.02,v),A(h,t.radius-.045,0),l,c)}}for(let[u,d]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])o(u,d,2.4,s);o(t.seatTop,t.tail.map((u,d)=>(u+t.nose[d])/2),1.6);for(let u of[.045,-.045])o(m(t.bb,u*.7),m(t.rear,u),1.2,s),o(m(t.seatTop,u*.4),m(t.rear,u),1.2,s),o(m(t.headLow,u*.8),m(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),o(t.headTop,t.stem,1.8),o(t.barL,t.barR,1.7);for(let u of["L","R"])o(t["bar"+u],t["hood"+u],1.9),o(t["hood"+u],t["lever"+u],1.9),o(t["lever"+u],t["drop1"+u],1.2),o(t["drop1"+u],t["drop2"+u],1.7),o(t.stem,t["pad"+u],.9),o(t["pad"+u],t["aero"+u],1.3),o(t["aero"+u],t["tip"+u],1.3);{let u=Mh(Md(t.armL,t.armR)),d=Mh(Nx(p,u)),g=.082,A=m(t.bb,-.05);for(let x=0;x<16;x++){let h=v=>A.map((w,b)=>{let M=Mh(Md(u,p.map(y=>y*u.reduce((f,_,E)=>f+_*p[E],0))));return w+(M[b]*Math.cos(v)+d[b]*Math.sin(v))*g});o(h(x/16*qs),h((x+1)/16*qs),1)}o(A,m(t.rear,-.05),.6)}for(let u of["L","R"])o(t["bb"+u],t["arm"+u],2),o(t["arm"+u],t["pedal"+u],2.2);o(t.bbL,t.bbR,1.6)}var El=Math.PI/180,kx=(i,t,e)=>Math.max(t,Math.min(e,i)),cn=(i,t,e)=>i+(t-i)*e,zx=i=>(i=kx(i,0,1),i*i*(3-2*i)),Vr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},bh=i=>[0,Math.cos(i*El),Math.sin(i*El)];function Cl(i,t){let e=zx((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:bh(cn(3,9,e)),ch:bh(cn(1,7,e)),hd:bh(cn(10,-3,e)),br:.2,lo:-.9},s=(a,c)=>[.05*a,-Math.cos(c*El),Math.sin(c*El)],r={L:[cn(24,74,e),cn(30,86,e)],R:[cn(6,-24,e),cn(26,40,e)]};for(let[a,c]of[["L",1],["R",-1]]){let[l,o]=r[a],p=s(c,l-o+72-20*e);n["t"+a]=Vr(s(c,l)),n["s"+a]=Vr(s(c,l-o)),n["d"+a]=n["e"+a]=Vr(p),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(t*9+c)*.06*(1-e);n["a"+a]=Vr([c*cn(.85,.42,e),cn(.12,-.75,e)+m,c>0?cn(0,-.5,e):cn(.1,.6,e)]),n["f"+a]=Vr([c*cn(.7,.05,e),cn(.3,-.05,e),cn(.35,.9,e)]),n["g"+a]=0}return n}var Ad={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var os=Ad.scooter,Sd=os.half[1],Td=Math.PI/180,wh=i=>[0,Math.cos(i*Td),Math.sin(i*Td)];function Ed(i,t,e){let{L:n}=i,s=1/t,r=[os.seat[0]*s,(os.seat[1]+Sd)*s,os.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),c={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:wh(9+4*a),ch:wh(16+5*a),hd:wh(3+2*a)};for(let[l,o]of[["L",1],["R",-1]]){let p=[o*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,u]=i.reach(i.hip(c,o),p,n.thigh,n.shin,[o*.1,1,.9]),d=i.norm([o*.12,.02,1]);c["t"+l]=m,c["s"+l]=u,c["d"+l]=c["e"+l]=d,c["p"+l]=0,c["y"+l]=o*.12;let g=[o*os.hands[0]*s-r[0],(os.hands[1]+Sd)*s-r[1],os.hands[2]*s-r[2]];[c["a"+l],c["f"+l]]=i.arm(c,o,g,[o*.7,-1,-.2])}return c.lo=-r[1],i.place(c,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function Cd(i,t,e){let{L:n}=i,s=e.ride,r=i.ss((e.go||0)/4),a=Math.sin(s.t*1.7)*.012,c=i.clamp(s.acc*.035,-.12,.12),l=i.clamp(s.side*.03,-.1,.1)+a,o=.03+.012*r+.006*Math.sin(s.t*2.3),p={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([l*.9-(e.bank||0)*.6,1,c+.03+.05*r]),ch:i.norm([l*.6-(e.bank||0)*.8,1,c*.7+.02+.04*r]),hd:i.norm([a-(e.bank||0),1,.05])},m=[l*.8,n.ank+n.thigh+n.shin+.03-o,c*.8+.01];for(let[d,g]of[["L",1],["R",-1]]){let A=[g*(.1+.04*r)-m[0],n.ank-m[1],(g>0?.05+.06*r:-.03-.07*r)-m[2]],[x,h]=i.reach(i.hip(p,g),A,n.thigh,n.shin,[g*.25,0,1]),v=i.norm([g*.28,0,1]);p["t"+d]=x,p["s"+d]=h,p["d"+d]=p["e"+d]=v,p["p"+d]=0,p["y"+d]=g*.28;let w=.2+.2*r+g*l*1.5;p["a"+d]=i.norm([g*w,-1,-.06-c]),p["f"+d]=i.norm([g*(w*.7),-1,.22+.2*r-c])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return p.lo=-m[1],i.place(u>.01?i.blend(p,{...Cl(1.5,s.t),lo:p.lo},u*.8):p,i.frame({size:1,off:m,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var Kw=Math.PI*2,Rd=(i,t,e)=>i+(t-i)*e,Id=(i,t,e)=>Math.max(t,Math.min(e,i)),Rl=i=>(i=Id(i,0,1),i*i*(3-2*i)),Hx={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},Gx={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Ld=["squint","knit","brow","sad","smile","shrug","tire"];function Pd(i,t){let e={...Gx,...Hx[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Ld.map(x=>[x,0]))},a=0,c=0,l=1,o=1.5,p=-1,m=0,u=0,d=0,g=0,A=4;return r.step=(x,h,v,w=0,b=null)=>{if(h=h||{},(l-=x)<0){let S=s()<.45,I=e.wide*(1-.8*w);a=S?0:(s()-.5)*1*I,c=S?0:(s()-.55)*.35*I,l=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&p<0&&(p=0)}let M=v?v[0]:a,y=v?v[1]:c,f=1-Math.exp(-x/.035),_=1-Math.exp(-x/.32);r.x+=(M-r.x)*f,r.y+=(y-r.y)*f,r.hx+=(M*.55-r.hx)*_,r.hy+=(y*.5-r.hy)*_,p<0&&(o-=x)<0&&(p=0,m=s()<.18?1:0,o=e.blink*(.4+1.2*s())),p>=0&&(p+=x,r.blink=p<.07?Rl(p/.07):p<.1?1:1-Rl((p-.1)/.15),p>.27&&(r.blink=0,p=m?-0:-1,m&&(m=0,p=0))),(A-=x)<0&&(g=s()<.5?0:.35+.5*s(),A=3+4*s()),d+=(g-d)*(1-Math.exp(-x/.7));for(let S of Ld){let I=S==="squint"||S==="shrug"?.12:S==="smile"||S==="sad"?e.late:.3;r.f[S]+=((h[S]||0)-r.f[S])*(1-Math.exp(-x/I))}u=(u+x*Rd(e.breath,38,r.f.tire)/60)%1;let E=u<.4?Rl(u/.4):1-Rl((u-.4)/.5);return r.breath=b?b.swell:(E-.45)*Rd(1,1.8,r.f.tire),r.wake+=x,r.smile=Id(e.smile+.35*d+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Ah=5,Dd=i=>{let t=yh[i]||yh[xh(i)]||[],e=[];for(let n=0;n<Ah;n++){let[s,r,a,c,l]=t[n]||[0,1,0,0,0];e.push(new Xt(s,1/r,a,c),new Xt(l,0,0,0))}return{value:e}};var Fd=`uniform vec4 uFig[${Ah*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${Ah};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var Vx=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Wx={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}};var hn=()=>({value:new Xt}),Bd=()=>({uBase:hn(),uCare:hn(),uCare2:hn(),uChkS:{value:new Xt(.047,0,.0145,.008)},uChkT:hn(),uLidO:hn(),uLidU:hn(),uSpk:hn(),uLine:hn(),uLineS:hn(),uLashS:hn(),uBrowC:hn(),uLipF:{value:new Xt(1,0,0,0)},uHi:hn(),uNail:hn(),uNail2:hn()}),Sh=(i,t)=>{let e=d=>Wx[d].of[t[d]]||null,n=(d,g,A)=>i[d].value.set(...g?Vx(g):[0,0,0],A||0),s=e("base")||{},r=e("cheek"),a=e("lid"),c=e("line"),l=e("lash")||{},o=e("brow"),p=e("lip"),m=e("glow")||{},u=e("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",c&&c.c,c&&c.k),i.uLineS.value.set(c?c.wing:0,c?c.low:0,0,0),i.uLashS.value.set(l.len||0,l.low||0,0,0),n("uBrowC",o&&o.c,o&&o.k),p?(n("uLipC",p.c,p.k),i.uLipF.value.set(p.gloss==null?1:p.gloss,p.grad||0,p.matte||0,p.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",m.c,m.k),i.uSpk.value.set(a&&a.spark||0,m.spark||0,u.style||0,0),n("uNail",u.c,u.k),n("uNail2",u.c2||u.c,0)},Nd=(i,t)=>{i.uCare.value.set(t.moist||0,t.blood||0,t.eye||0,t.hair||0),i.uCare2.value.set(t.lip||0,t.burn||0,0,0)},Ud="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",Od=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,kd=`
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
`;var Xx={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},zd=i=>{let t=Xx[i];return{uIr:{value:t?t.k:0},uIrL:{value:new le},uIrR:{value:new le(...t?t.r:[1,1])},...Object.fromEntries([0,1,2,3].map(e=>[`uIr${e}`,{value:new st(...t?t.col[e]:[0,0,0])}]))}},Hd="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",Gd="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",Vd=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,Wd=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var Qd={nagi:{lipY:1.37992,mouthW:.01187,bow:12.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},Yx={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},qx={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},jd=i=>!!Qd[i]&&!Ws,ls=i=>new st(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),Th=([i,t])=>{let e=ls(i);return new Xt(e.x,e.y,e.z,t)};function Ll(i,t,e){let n={...Yx[e],...(qx[t]||{})[e]||{}};i.uLipC.value.copy(Th(n.lip)),i.uChk.value.copy(Th(n.cheek)),i.uLid.value.copy(Th(n.lid)),Sh(i,{})}function Jd(i,t,e={}){Ll(i,t,"bare"),Sh(i,e)}var Kd=Nd,Eh={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},Qx={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Lh(i,t,e){let n=Eh[e]||Qx[t]||Eh.base,s=ls(n.tone),r=ls(Eh.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var Xd={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function Ih(i,t){let e=Xd[t]||Xd.none,n=s=>ls(s||"#000000");i.uLn0.value.set(...n(e.ring),e.k),i.uLn1.value.set(...n(e.mid),(e.size||1)-1),i.uLn2.value.set(...n(e.lit),(e.edge||[0])[0]),i.uLn3.value.set(...n((e.in||[])[0]),(e.in||[0,0])[1]),i.uLn4.value.set((e.edge||[0,.1])[1],...e.ray||[0,0],0)}var Zd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Ch=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Rh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],Yd=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],qd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],jx=i=>i.toFixed(4),Qs=(i,t,e,n)=>`const vec${n-e} ${i}[${t.length}]=vec${n-e}[${t.length}](${t.map(s=>`vec${n-e}(${s.slice(e,n).map(jx).join(",")})`).join(",")});`,Jx=`${Qs("LA",Ch,0,3)}${Qs("LB",Ch,3,6)}${Qs("RA",Rh,0,3)}${Qs("RB",Rh,3,6)}${Qs("FO",Yd,0,4)}${Qs("PA",qd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Ch.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Rh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${Yd.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${qd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,Kx=`${Ur}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${Ud}${Hd}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${Zd}
${Jx}
float gs(float x,float w){x/=w;return exp(-x*x);}
${Od}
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
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${kd}}}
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
${Vd}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${Wd}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function $d(i,t,e,n,s,r=.5){let a=Qd[i],c={...Bd(),...zd(i),uLow:{value:new Xt(...a.low||[0,0,0,0])},uFold:{value:new Xt(...a.fold||[0,0,0,0])},uSeam:{value:new Xt(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:Dd(i),uCast:{value:ls(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new st(1,1,1)},uSkSh:{value:new st(1,1,1)},uMole:{value:new Xt(9,9,9,9)},uMark:{value:new Xt},uLn0:{value:new Xt},uLn1:{value:new Xt},uLn2:{value:new Xt},uLn3:{value:new Xt},uLn4:{value:new Xt(.1,0,0,0)},uTip:{value:ls(a.tip)},uShine:{value:ls(a.shine)},uGaze:{value:new st},uFace:{value:new Xt},uLipC:{value:new Xt},uChk:{value:new Xt},uLid:{value:new Xt},uAtF:{value:new Xt(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};Ll(c,i,"bare"),Lh(c,i),Ih(c,"none");let l=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,o=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",l+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new Re({uniforms:Object.assign({},t.uniforms,We,e,c),side:Be,fragmentShader:Kx,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+t0(o(t.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,Gd+"}")}),U:c}}var Zx=Fd+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,t0=i=>i.replace("vec3 place(){",Zx+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function e0(i,t){let e=i.attributes.glow,n=[];for(let a=0;a<e.count;a+=3){let c=e.getX(a);c>.06&&c<.1&&n.push(a,a+1,a+2)}let s=new nn;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new Ce(s,new Re({uniforms:t.mat.uniforms,side:Be,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+t.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+t.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function n0(i,t,e,n=1,s={}){let r=i.material,a=new Ce(i.geometry,new Re({side:Fe,uniforms:Object.assign({},r.uniforms,We,t,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+t0(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Ur}${Zd}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var o0=window.LightJoints,Ph=window.LightGait,js=window.LightStride,$x=window.LightStand,Il=window.LightWeight,cs=window.LightPeople,Nh=window.TriCore,Gn=window.TriBike,Wr=window.TriSwim,Yr=window.TriBody,In=window.TriMuscle,ty={...cd,...xd},ey={...hd,...yd},ny={...ud,..._d},{clamp:un,mix:Fl,ss:Dh,soft:LA,sub:Xr,add:Fh,len:Pl,reach:iy,norm:i0,lerp:s0}=Nh,sy={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...vd},r0=[["L","left",1],["R","right",-1]],Bh=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?Fl(r,a,e):a.map((c,l)=>Fl(r[l],c,e))}return n};cs.TABLE.asa=cs.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Al)cs.TABLE[i]={body:{...Al[i]},...gd[i]},Yr.MADE[i]=md[i];var Uh=i=>Object.assign({},cs.get(i,"body"),Yr.BASE,Yr.MADE[i]);function a0(i,t){let e=Object.assign(Uh(i),t||{});return Object.assign(cs.TABLE[i].body,e,Yr.girths(e)),Yr.body(e)}async function l0(i){let t=await Yf(i),e={};for(let n of t.ids)e[n]=a0(n);return{ids:t.ids,body:n=>e[n],flesh:Uh,shape:(n,s)=>e[n]=a0(n,s),make:n=>hy(t,n,e[n])}}var ry=(i,t,e,n,s,r)=>{if(!Sl[i])return $x.joints(i==="asa"?"rina":i,t,e,n);let a=cs.sway(r&&_h[i]?Object.assign({},Sl[i],_h[i]):Sl[i],i,n),c=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*e],br:.25*e});if(s){let l=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,o=s.f.shrug;c.ch=[a.ch[0]-.012*l,a.ch[1],a.ch[2]-.016*s.breath+.05*o],c.sp=[a.sp[0]+.01*l,a.sp[1],a.sp[2]],c.pdrop=a.pdrop*(1+.25*l),c.hy=a.hy+s.hx,c.hd=[a.hd[0]+.012*l+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*o],c.br=.35*s.breath+.9*o;for(let p of r?["aL","fL"]:["aL","aR","fL","fR"])c[p]=[a[p][0]*(1+.05*s.breath-.35*o),a[p][1],a[p][2]+.012*l+(p[0]==="f"?.12:.05)*o]}return o0.joints({q:c,yaw:t,bank:0},[0,0,0])},ay=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,oy=`${Ur}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ws?"":`{${ay}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Dl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],ly=i=>{i=un(i,2,6.5);let t=0;for(;t<Dl.length-2&&i>Dl[t+1][0];)t++;let[e,n]=Dl[t],[s,r]=Dl[t+1];return Math.min(1,Fl(n,r,(i-e)/(s-e))/js.stepLen(i))},cy=i=>(i.aR=i0(s0(i.aR,[-.34,-.9,-.26],.68)),i.fR=i0(s0(i.fR,[-.16,-.3,.94],.68)),i);function hy(i,t,e){let n=i.make(t),s=n.h,r=new Rn,a=new Float32Array(In.N*2),c={uInk:{value:new ae(1,1,1)},uBg:We.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ae(1,.36,.12)},uAct:{value:a}},l=Uh(t),o=n.body.geometry.toNonIndexed(),p=o.attributes.position,m=p.count,u=o.attributes.si.array,d=o.attributes.sw.array,g=o.attributes.normal.array,A=o.attributes.mu.array,x=n.U.uLo.value,h=n.U.uSz.value,v=new Float32Array(m*3);for(let D=0;D<m;D++){let at=0;for(let vt=1;vt<4;vt++)d[D*4+vt]>d[D*4+at]&&(at=vt);let et=x.x+p.getX(D)*h.x,V=x.y+p.getY(D)*h.y,rt=x.z+p.getZ(D)*h.z,J=o.attributes.sway.array[D]>0,[it,dt]=J?[0,0]:In.where(et,V,rt,g[D*3+2]/127,g[D*3+1]/127,ii[u[D*4+at]]);v[D*3]=D%3,v[D*3+1]=it+(et<0?In.N:0),v[D*3+2]=dt,it===8&&dt>0&&(A[D*4]=(et>0?0:4)+3,A[D*4+1]=Math.round(dt*127))}o.setAttribute("cm",new De(v,3)),o.deleteAttribute("line");let w=n.body.material,b=jd(t)?$d(t,w,c,In.N*2,Ys[t]||.9,un(.5+(l.muL-1)*.9+(1-l.fat)*.5,.2,1.1)):null,M=b?b.mat:new Re({uniforms:Object.assign({},w.uniforms,We,c),side:Be,fragmentShader:oy,vertexShader:`attribute vec3 cm;uniform float uAct[${In.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+w.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Ys[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Ys[t]?".036":".055")+",q.z)*step("+(Ys[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),y=new Ce(o,M);y.frustumCulled=!1,r.add(y),b&&r.add(n0(n.line,{},Ys[t]||.9,b.U.uNape.value,b.U),e0(o,b));let f=b?Pd(t,t.charCodeAt(0)+t.length):null,_={color:new ae(1,1,1)},E=new el(bd);r.add(E.mesh),E.mesh.visible=!1;let S=new ae,I=Ph.create({},s),U=js.create(ty[t]||{},s),O=Il.create(sy[t],cs.get(t,"wear")),G=In.create(),F=Gn.create(ey[t],s),z=Wr.create(ny[t],s),k=U.st.len||1;js.stand(U,0),js.go(U);let W=0,X=2,Q="",Z=0,P={k:0},R=new st,N=D=>n.bone(D,R).toArray(),H=(D,at,et)=>o0.joints({q:D,yaw:at,lo:D.lo,bank:-(et||0)},[0,0,0]),j=Al[t]?3:2;function q(D,at,et,V){let rt=Fh(at,D.hiL.map((dt,vt)=>(dt+D.hiR[vt])/2*s)),J={dt:0,bb:et.bb,wind:et.wind,lid:et.lid,blink:et.blink,smile:et.smile},it=at;for(let dt=0,vt=V?j:1;dt<vt;dt++){n.set(D,it,J);let ft=N("leftUpperLeg"),Tt=N("rightUpperLeg");if(it=it.map((bt,wt)=>bt+rt[wt]-(ft[wt]+Tt[wt])/2),V)for(let[bt,wt]of r0){let tt=N(wt+"UpperArm"),At=N(wt+"LowerArm"),L=N(wt+"Hand"),ct=rt.map((Ht,Ot)=>Ht-(ft[Ot]+Tt[Ot])/2),Et=Fh(tt,ct),Bt=Xr(D["el"+bt],D["sh"+bt]),[xt,se]=iy(Et,V[bt],Pl(Xr(At,tt)),Pl(Xr(L,At)),Bt);D["el"+bt]=Fh(D["sh"+bt],xt,.25),D["fd"+bt]=se}}return n.set(D,it,et),it}{let D=[0,1].map(at=>{let et=Gn.create({},s);for(let vt=0;vt<90;vt++)Gn.step(et,{v:9,lean:at},.05);let V=Gn.body(et,Gn.pose(et),{unit:1,at:[0,0,0]});q(V,[0,0,0],{dt:0});let rt=N("leftUpperArm"),J=N("rightUpperArm"),it=N("leftLowerArm"),dt=N("leftHand");return{sh:[(rt[0]-J[0])/2/s,((rt[1]+J[1])/2-Gn.GEOM.bb)/s,(rt[2]+J[2])/2/s],ua:Pl(Xr(it,rt))/s,fa:Pl(Xr(dt,it))/s}});Gn.tune(F,D[0].sh,D[1].sh,D[0].ua,D[0].fa)}let $;return{id:t,root:r,look:c,bikeMat:_,face:D=>{D||($=null)},play:(D,at)=>$&&$.play(D,at),hurt:()=>$&&$.hurt(),dressy:!!b,makeup:D=>b&&Ll(b.U,t,D),skin:D=>b&&Lh(b.U,t,D),lens:D=>b&&Ih(b.U,D),cosme:D=>b&&Jd(b.U,t,D),care:D=>b&&Kd(b.U,D),body:e,act:G.act,bike:F,run:U,get hit(){return Q},get stroke(){return z.ph},head:()=>n.bone("head"),bone:D=>n.bone(D),set(D,at,et){Q="";let V=D.yaw,rt=Math.sin(V),J=Math.cos(V),it=[D.x,D.y,D.z];W+=((D.air?1:0)-W)*(1-Math.exp(-et/.07)),(X-=et)<-.14&&(X=2+Math.random()*3);let dt={dt:et,wind:[0,0,0],blink:X<0?1:0,lid:X<0?1:0,smile:D.joy?.7:.15,mouth:0,ef:0};if(E.mesh.visible=D.mode==="bike"&&!D.ride,f){let vt=null;if(D.look){let L=n.bone("head",R),ct=D.look[0]-L.x,Et=D.look[1]-L.y-.06,Bt=D.look[2]-L.z,xt=Math.atan2(ct*Math.cos(V)-Bt*Math.sin(V),ct*Math.sin(V)+Bt*Math.cos(V));vt=[un(xt,-.95,.95),un(Math.atan2(Et,Math.hypot(ct,Bt)),-.4,.4)]}$===void 0&&($=ad(this,t));let ft=D.feel;if($){let L=$.body(ft,vt,D.body);vt=L.look,ft=L.feel}let Tt=f.step(et,ft,vt,D.v>.5?1:0,D.body),bt=Tt.f,wt=b.U;dt.blink=dt.lid=Math.max(Tt.blink,.42*bt.squint);{let L=Math.max(Tt.smile,D.joy?.85:0),ct=un((L-.45)/.35,0,1),Et=ct*ct*(3-2*ct);wt.uSmile.value=L*(1-Et)*1.5,dt.smile=L*Et}dt.bb=Tt.breath*1.1;let tt=un((Tt.x-Tt.hx)*1.5,-1,1),At=un((Tt.y-Tt.hy)*2.4,-1,1);wt.uGrip.value=D.hold?1:0;{let L=.02+.09*bt.sad;wt.uIrL.value.set(L*Math.sin(at*1.1),.5*L*Math.cos(at*1.7))}wt.uOpen.value=un(dt.smile*4,0,1),wt.uGaze.value.set(.0046*tt,.003*At,-.007*un(dt.blink*2-1,0,1)),wt.uFace.value.set(bt.brow-.35*bt.squint+.06*Tt.breath,bt.knit+.3*bt.squint,bt.squint+.5*dt.smile,bt.sad),$&&(dt.blink=dt.lid=Tt.blink,dt.smile=0)}if(D.ride){let vt=D.go||0;dt.wind=[-rt*vt*.035,.012*vt,-J*vt*.035],D.ride.kind==="scooter"?q(Ed(Nh,s,D),it,dt,D.ride.hands):q(Cd(Nh,s,D),it,dt),In.rest(G,et)}else if(D.mode==="bike"){let vt=Math.tan(un(D.tilt||0,-1,1)),ft=!D.coast&&!D.air&&!D.dash&&vt>(P.k>.5?.04:.08)&&D.v<9&&D.v>.8?1:0;P.k=ft,Gn.step(F,{v:D.v,lean:D.dash?1:0,stand:ft,coast:D.coast,air:D.air},et);let Tt=Gn.pose(F),bt={yaw:V,bank:D.bank||0,slope:vt},wt=Gn.body(F,Tt,{unit:1,at:[0,0,0],...bt}),tt=Gn.parts(F,{at:it,...bt});dt.wind=[-rt*D.v*.035,.012*D.v,-J*D.v*.035],q(wt,it,dt,{L:tt.wristL,R:tt.wristR}),In.rest(G,et);let At=_.color.getRGB(S,$e).toArray(),L=c.uInk.value.toArray();E.begin(),wd(E,tt,0,At,L.map((ct,Et)=>Fl(ct,At[Et],.45)),!Ws),E.end()}else if(D.mode==="swim"){let vt=Math.sin(at*1.7)*.05;D.dash&&!z.one&&z.push<.6&&Wr.pull(z),Wr.step(z,{v:D.v,under:D.surf?0:1,push:D.dash?1:un(D.v/3.4,0,.85)},et);let ft=Dh(z.sp),Tt=Wr.body(z,Wr.pose(z,{}),{unit:1,at:[0,0,0],yaw:V,pitch:D.pitch||0,bank:D.bank||0});z.hit&&D.surf&&(Q=z.hit),dt.wind=[-rt*D.v*.05+J*vt,.07*(1-ft)-(D.vy||0)*.05,-J*D.v*.05-rt*vt],q(Tt,it,dt),In.rest(G,et)}else{let vt=D.v,ft=Dh((vt-1.9)/.9),Tt=et?(vt-Z)/et:0;Z=vt,Ph.step(I,Math.min(vt,2.4),et,D.slope||0),U.st.len=k*ly(Math.max(vt,2.2)),js.step(U,{v:Math.max(vt,2.2),a:un(D.acc==null?Tt:D.acc,-5,5),slope:D.slope||0},et),!D.air&&vt>.4&&(Q=vt>2.2?U.hit:I.hit);let bt=D.hold?cy:L=>L,wt=ft<1?H(bt(Ph.pose(I,Math.sin(at*1.7)*.4)),V):null;if(ft>0){let L=js.pose(U,{dig:un((vt-4.5)/3.5,0,.55)});D.air&&(U.load=0),Il.body(O,U,L,et);let ct=H(bt(L),V,D.bank);wt=wt?Bh(wt,ct,ft):ct}let tt=un(1-vt/.5,0,1);tt>0&&(wt=Bh(wt,ry(t,V,Math.sin(at*1.7),at,f,D.hold),tt)),W>.01&&(wt=Bh(wt,H(Cl(D.vy||0,at),V),Dh(W))),D.air||ft<=0?In.rest(G,et):In.step(G,U,et,{acc:D.acc||0,slope:D.slope||0});let At=U.v;U.v=vt/s,Il.soft(O,U,wt,V,et),U.v=At,r0.forEach(([L],ct)=>{let Et=G.act[L],Bt=O.mu,xt=Il.P.bulge;Bt[ct*4][0]=xt[0]*Et[1]*l.muL,Bt[ct*4+1][0]=xt[1]*Et[2]*l.muL,Bt[ct*4+2][0]=xt[2]*Et[3]*l.muL,Bt[ct*4+3][0]=.006*Et[8]*l.muU}),dt.weight=O,n.set(wt,it,dt)}$&&f&&$.step(et,f.f,{smile:f.smile,joy:D.joy,body:D.body,t:at}),this.lid=dt.lid,a.set(G.act.L,0),a.set(G.act.R,In.N)}}}var Me=(i,t,e)=>Math.max(t,Math.min(e,i)),Vn=(i,t,e)=>i+(t-i)*e,Js=i=>(i=Me(i,0,1),i*i*(3-2*i)),Xe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e/n)),Se=(i,t,e,n,s,r)=>({sense:i,force:t,speed:e,settle:n,move:s,fit:r??.2+.55*s}),uy={nagi:Se(.85,.3,.15,.2,.35,.6),ren:Se(.55,.9,.9,.85,.9,.7),kaya:Se(.6,.15,.6,.25,.75,.9),chika:Se(.5,.6,.8,.6,.95),w20b:Se(.7,.35,.4,.4,.4),w20c:Se(.65,.75,.95,.7,.6),aki:Se(.5,.55,.75,.9,.7),mio:Se(.6,1,.95,.9,.9),saki:Se(.4,.3,.4,.6,.55),tomo:Se(.8,.4,.5,.3,.65),shino:Se(.45,.4,.25,.85,.35),ritsu:Se(.75,.15,.5,.7,.5),maki:Se(.7,.85,.85,.75,.8),taku:Se(.65,.85,.9,.5,.75),sou:Se(.6,.25,.2,.35,.5),kai:Se(.95,.95,.95,.95,.45),sapano:Se(.55,.45,.7,.6,.8),kenaso:Se(.6,.35,.35,.15,.3),tebido:Se(.35,.6,.6,.4,.6),modaso:Se(.9,.3,.6,.3,.4),pinamo:Se(.6,.65,.7,.5,.7),bometo:Se(.25,.6,.8,.9,.8),nopamo:Se(.7,.2,.35,.4,.3),sepido:Se(.85,.45,.7,.15,.55)},fy=Se(.55,.5,.55,.5,.5,.45);function dy(i,t,e=0){let n=Math.max(0,i)*60,s=e<0?Math.max(e,-.1)*.4:Math.min(e,.4);if(t==="ride")return 1.5;if(t==="bike")return Math.max(0,.16*i*i+.6*i+(i>.5?.6*n*Math.max(0,s):0));if(t==="swim")return i<.1?5:8+14*Math.pow(i,1.6);let r=.1*n+1.8*n*s,a=.2*n+.9*n*s;return Math.max(0,Vn(r,a,Js((i-1.8)/.6)))}var py=[1.5,2,2.5,3,4];function c0(i,t={}){let e=uy[i]||fy,n=Math.abs(((t.seed||1)*7919+[...String(i)].reduce((d,g)=>d*31+g.charCodeAt(0)|0,7))%2147483646)+1,s=()=>(n=n*16807%2147483647)/2147483647;for(let d=0;d<4;d++)s();let r=t.body&&t.body.height||1.6,a={max:38+20*e.fit,rest:72-16*e.fit,top:186,rate:15.5-2.5*e.fit+(s()-.5)*1.5,rateMax:(38+16*e.fit)*(.88+.3*s()),vt:.5*Math.pow(r/1.6,2),vtMax:1.95*Math.pow(r/1.6,3),up:46-28*e.fit,cad:.95+.1*s(),lock:s()<11/14};a.bend=(a.vtMax/a.vt-1.8)/(.8*a.vtMax/a.vt);let c={beat:a.rest,mean:a.rest,pulse:s(),beats:0,breath:a.rate,lung:0,depth:0,flow:0,effort:0,rib:0,belly:0,shoulder:0,mouth:0,flush:0,swell:0,calm:1,deep:!1,step:0},l={quick:0,hr:0,fast:0,slow:0,debt:0,warm:0,N:0,J:0,j:0,hush:0,ease:0,S:0,mid:0},o={ph:s(),T:60/a.rate,duty:.4,from:0,to:a.vt,vol:0,vt:a.vt,hold:0,deep:0,ratio:0,S0:0,S1:null,gasp:!1,sigh:60+200*s(),out:0};function p(d,g){o.ph=0,o.from=o.vol,o.gasp=!1;let A=g,x=d.talk&&A<.4,h=a.rate+(a.rateMax-a.rate)*(.35*A+.65*A*A)+5*l.N*(1-A)+1.5*l.warm,v=a.vt+(a.vtMax-a.vt)*Math.pow(Me(A/.65,0,1),.85);v*=1-.2*l.N*(1-A),h*=Vn(1,.97,l.hush);let w=.1*(1-.7*A)*(1-.6*l.hush);h*=1+w*(s()*2-1),v*=1+w*(s()*2-1),o.duty=Vn(.4,.48,A),x&&(h=11+3*s(),v*=1.35,o.duty=.2),!o.deep&&l.N>.3&&!(d.tense>.3)&&A<.3&&s()<.12+.3*e.settle&&(o.deep=3),c.deep=!1,o.deep>0&&!x?(o.deep--,c.deep=!0,h=Math.max(6,h*Vn(.42,.75,Me(A*2,0,1))),v=Math.min(a.vtMax,Math.max(v*1.2,.62*a.vtMax)),o.duty=.42):o.sigh<0&&A<.3&&!x&&(o.sigh=150+260*s(),v=Math.min(a.vtMax,v*2),h*=.75);let b=d.sps;if(o.ratio=0,b&&a.lock&&!c.deep){let M=b*60/h,y=_=>Math.abs(Math.log(_/M)),f=o.last&&y(o.last)<.16?o.last:py.reduce((_,E)=>y(E)<y(_)?E:_);if(y(f)<.22){o.ratio=o.last=f,o.S0=o.S1!=null&&Math.abs(l.S-o.S1)<.2?o.S1:l.S,o.S1=Math.round((o.S0+f)*2)/2;let _=b*60/(o.S1-o.S0);v=Math.min(a.vtMax,v*Me(h/_,.85,1.2)),h=_}}else o.last=0;o.T=60/h,o.vt=v,o.to=v}let m={id:i,P:e,B:a,q:l,s:c,startle:(d=1)=>{d=Me(d,0,1),l.J=Math.max(l.J,d),l.N=Math.max(l.N,.35*d*e.sense),o.from=o.vol,o.ph=0,o.gasp=!0,o.ratio=0,o.to=Math.max(o.vol,a.vt*(.9+.9*d)),o.duty=.3,o.T=1.3,o.hold=.35+.5*d,o.deep=0},tense:(d=1)=>{m.push=Math.max(m.push||0,Me(d,0,1))},deep:(d=3)=>{o.deep=Me(Math.round(d),0,8)},relief:()=>{m.push=0,l.N*=.45,l.ease=1,o.deep=0,o.sigh=-1},step:(d,g={})=>{d=Me(+d||0,0,60);for(let A=Math.ceil(d/.5),x=0;x<A;x++)u(d/A,g);return c},save:()=>({q:{...l},mean:c.mean}),load:d=>{if(d&&d.q)for(let g in l)Number.isFinite(d.q[g])&&(l[g]=d.q[g])}};function u(d,g){let A=Number.isFinite(g.v)?Math.max(0,g.v):0,x=g.mode||"run",h=Me(g.hot||0,0,1),v=g.sleep?1:0,w=Me(dy(A,x,g.slope||0)/(a.max-3.5),0,1),b=v||g.sit||x!=="run"?0:.03,M=Math.max(w,b);l.debt=Xe(l.debt,Me((M-.5)*2,0,1),d,M>.5?120:190),l.warm=Xe(l.warm,h*(.3+.7*M),d,M>.3?900:400),l.hush=Xe(l.hush,v,d,240);let y=M+.35*l.debt*(1-M);l.quick=Xe(l.quick,y,d,5),l.hr=Xe(l.hr,l.quick,d,l.quick>l.hr?a.up:42-12*e.fit+130*l.debt);let f=m.push||0;f&&(m.push=Xe(f,0,d,25),m.push<.03&&(m.push=0));let _=Math.max(Me(g.tense||0,0,1),f);l.N=Xe(l.N,_,d,_>l.N?Vn(22,3,e.speed):Vn(170,35,e.settle)*(c.deep?.35:1)*(1-.6*l.ease)),l.J=Xe(l.J,0,d,Vn(14,5,e.settle)),l.j=Xe(l.j,l.J,d,l.J>l.j?1:2.5),l.ease=Xe(l.ease,0,d,40),l.fast=Xe(l.fast,M,d,M>l.fast?2.5:4),l.slow=Xe(l.slow,M+.3*l.debt*(1-M),d,M>l.slow?35:32+60*l.debt);let E=Me(.55*l.fast+.45*l.slow,0,1);o.sigh-=d;let S=x==="run"&&A>2.2,I=0;if(g.sps=0,S){let P=a.cad*(150+8*A)/120;if(Number.isFinite(g.stride)){o.seen==null&&(o.ratio=0);let R=g.stride-(o.seen==null?g.stride:o.seen);I=R<0||R>1+3*d?P*d:R,o.seen=g.stride}else I=P*d;l.S+=I,o.sps=Xe(o.sps||P,d>0?I/d:P,d,1),g.sps=o.sps}else o.seen=null,o.sps=0,o.ratio&&(o.ratio=0,o.T=Math.max(.8,o.T));S&&Number.isFinite(g.stride)&&(l.S=Math.floor(l.S)+(g.stride%1+1)%1+(Math.abs((g.stride%1+1)%1-(l.S-Math.floor(l.S)))>.5?(g.stride%1+1)%1<.5?1:-1:0)),o.hold>0&&o.gasp&&o.ph>=o.duty?o.hold-=d:o.ph=o.ratio?Math.max(o.ph,(l.S-o.S0)/(o.S1-o.S0)):o.ph+d/o.T,o.ph>=1&&p(g,E);let U=Vn(.18,.02,Me(E*2.5,0,1)),O=o.vol,G=o.ph<o.duty?Js(o.ph/o.duty):1-Js((o.ph-o.duty)/(1-o.duty-U));o.vol=o.ph<o.duty?Vn(o.from,o.to,G):o.to*G;let F=d>0?(o.vol-O)/d:0,z=60/o.T,k=27*Math.pow(6/Math.max(6,z),1.6)*Me(o.vt/(.5*a.vtMax),.7,1.1)*Math.pow(1-l.hr,3)*(1-.5*l.N);l.mid=Xe(l.mid,G-.42,d,.7),c.mean=a.rest+(a.top-a.rest)*Me(l.hr,0,1)+(4+24*l.hr)*l.warm-4*l.hush*(1-l.hr)+(g.talk?4:0)*(1-l.hr)+(26*(.6+.8*e.sense)*l.N+(7+13*e.sense)*l.j-3*l.ease)*(1-l.hr),c.mean=Math.min(c.mean,a.top),c.beat=Me(c.mean+k*l.mid,45,a.top);let W=c.pulse+c.beat/60*d;c.beats+=Math.floor(W),c.pulse=W%1;let X=P=>(1+a.bend)*P/(a.vt+a.bend*P),Q=Me((o.vt-a.vt)/(a.vtMax-a.vt),0,1);c.breath=z,c.effort=E,c.lung=Me(o.vol/a.vtMax,0,1),c.depth=Xe(c.depth,Q,d,.8),c.flow=Me(F/(a.vtMax*2.2),-1,1),l.c=Xe(l.c==null?.45:l.c,.45*X(o.vt),d,1.5),c.swell=Me(X(o.vol)-l.c,-1,1.6);let Z=v?1:0;c.rib=Me(c.lung*Vn(1.06,.75,Z),0,1),c.belly=Me(c.lung*Vn(.94,1.25,Z),0,1),c.shoulder=Me(c.lung*Js((Math.max(c.depth*.5,E)-.3)/.6)+.35*l.j*e.force,0,1),c.mouth=Xe(c.mouth,Me(Math.max(Js((E-.4)/.45)*(.55+.45*Math.abs(c.flow)),.4*l.j,c.deep&&F<0?.25:0),0,1),d,.18),c.flush=Xe(c.flush,Me(.8*Js((l.hr-.25)/.6)+.35*l.warm+.2*l.N*e.force,0,1),d,50),c.calm=1-l.N,c.step=o.ratio}return m.step(.01,{}),m}var h0=i=>i.effort>.75?"\u606F\u304C\u306F\u305A\u3093\u3067\u3001\u53E3\u3067\u606F\u3092\u3057\u3066\u3044\u308B":i.effort>.45?"\u606F\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B":i.deep?"\u6DF1\u304F\u606F\u3092\u3057\u3066\u3044\u308B":i.effort>.22?"\u5C11\u3057\u606F\u304C\u306F\u305A\u3093\u3067\u3044\u308B":i.calm<.65?"\u3069\u304D\u3069\u304D\u3057\u3066\u3044\u308B":"\u9759\u304B\u306B\u606F\u3092\u3057\u3066\u3044\u308B";var Te=i=>document.getElementById(i),Ul=new URLSearchParams(location.search),qr=(i,t,e)=>Math.max(t,Math.min(e,i)),wn={nagi:["\u30CD\u30BB\u30DE","#257de0"],ren:["\u30D3\u30E2\u30CA","#f47230"],kaya:["\u30AB\u30D4\u30DE","#00b894"]},Hh={stand:["\u7ACB\u3064",0],walk:["\u6B69\u304F",1.4],run:["\u8D70\u308B",2.8],fast:["\u901F\u304F\u8D70\u308B",4]},hs=[["stand",20],["run",100],["stand",150]],Bl=270,Zs=.25,Jt={who:wn[Ul.get("who")]?Ul.get("who"):"nagi",act:"stand",hot:!1,hill:!1,speed:1,auto:0,yaw:-.5,pitch:.04,zoom:1},Le={},jr={},Ie={t:[],act:[],beat:{},breath:{}},ri=[],fn=0,u0=0,kh=0,zh=0,Qr=null,f0=0;for(let i in wn)Le[i]=c0(i,{seed:5}),Le[i].step(30,{}),Ie.beat[i]=[],Ie.breath[i]=[],Le[i].soft=Le[i].s.breath;var Ks=new Zo({canvas:Te("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:Ul.has("still")}),Gh=new fr,us=new tn(24,1,.05,60);Ks.setClearColor(0,0);us.layers.enable(1);var p0=new Ce(new $i(.78,.6).rotateX(-Math.PI/2),new Re({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}"}));p0.position.y=.003;Gh.add(p0);We.uBg.value.setRGB(.9,.95,.97);We.uTop.value.setRGB(.8,.9,.96);We.uFog.value=0;We.uDay.value=1;We.uKeep.value=0;We.uSun.value.set(.5,.72,.62).normalize();We.uSunC.value.set(.5,.46,.38);We.uSkyC.value.set(.66,.7,.76);We.uGndC.value.set(.5,.5,.48);function m0(i){let t=i*Jt.speed;if(fn+=t,u0+=i,Jt.auto>0||Jt.auto===0&&Jt.on){Jt.auto+=t;let a=Jt.auto,c=0;for(;c<hs.length-1&&a>hs[c][1];)a-=hs[c++][1];Jt.act!==hs[c][0]&&(Jt.act=hs[c][0],bi()),c===hs.length-1&&a>hs[c][1]&&(Jt.on=!1,Jt.auto=0,bi())}let e=Hh[Jt.act][1],n={v:e,slope:Jt.hill?.08:0,hot:Jt.hot?1:0},s=jr[Jt.who];for(let a in Le){let c=Le[a];c.step(t,a===Jt.who&&s&&Jt.speed===1&&e>2.2?{...n,stride:s.run.ph}:n),c.soft+=(c.s.breath-c.soft)*(1-Math.exp(-t/2))}if(fn>=zh){zh=fn+Zs,Ie.t.push(fn),Ie.act.push(Jt.act);for(let a in Le)Ie.beat[a].push(Le[a].s.beat),Ie.breath[a].push(Le[a].soft);for(;Ie.t[0]<fn-Bl;){Ie.t.shift(),Ie.act.shift();for(let a in Le)Ie.beat[a].shift(),Ie.breath[a].shift()}}let r=Le[Jt.who].s;for(ri.push([fn,r.swell,r.beats]);ri[0][0]<fn-20*Jt.speed;)ri.shift();s&&s.set({mode:"run",x:0,y:0,z:0,yaw:0,v:e,vy:0,bank:0,pitch:0,tilt:0,surf:0,slope:n.slope,coast:!1,body:r,feel:{brow:Le[Jt.who].q.j*.9,knit:Le[Jt.who].q.N*.4,tire:0}},u0,Math.max(i,.001))}function g0(){let i=Te("stage").clientWidth,t=Te("stage").clientHeight,e=Math.min(2,devicePixelRatio||1);(Ks.domElement.width!==Math.floor(i*e)||Ks.domElement.height!==Math.floor(t*e))&&(Ks.setPixelRatio(e),Ks.setSize(i,t,!1),We.uRes.value.set(i/2,t/2),We.uPx.value=.62);let n=i/t,s=Math.max(1.84,1.05/n),r=s/2/Math.tan(us.fov*Math.PI/360)*Jt.zoom,a=Math.cos(Jt.pitch),c=.8+.42*qr((1-Jt.zoom)/.5,0,1);us.aspect=n,us.position.set(Math.sin(Jt.yaw)*a*r,c+Math.sin(Jt.pitch)*r,Math.cos(Jt.yaw)*a*r),us.lookAt(0,c,0),us.updateProjectionMatrix(),Ks.render(Gh,us)}var Ol="#16324a",Nl="#4d6475",v0="#dbe5e9",my="#e8eff2",x0='system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif';function y0(i){let t=i.clientWidth,e=i.clientHeight,n=Math.min(2,devicePixelRatio||1);(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n));let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),s.font=`13px ${x0}`,s.lineJoin=s.lineCap="round",[s,t,e]}function d0(i,t,e,n,s){let[r,a,c]=y0(i),l=34,o=98,p=8,m=24,u=M=>l+(a-l-o)*(1-(fn-M)/Bl),d=M=>p+(c-p-m)*(1-(M-e)/(n-e)),g=Ie.t;if(!g.length)return;for(let M=0,y=-1;M<=g.length;M++){let f=M<g.length&&Ie.act[M]!=="stand";if(f&&y<0&&(y=M),y>=0&&(!f||Ie.act[M]!==Ie.act[y])){let _=u(g[y]),E=u(g[Math.min(M,g.length-1)]),S=Hh[Ie.act[y]][0];r.fillStyle=my,r.fillRect(_,p,E-_,c-p-m),r.fillStyle=Nl,r.textAlign="left",r.textBaseline="top",r.measureText(S).width+10<E-_&&r.fillText(S,_+5,p+4),y=f?M:-1}}r.lineWidth=1,r.textBaseline="middle";for(let M of s)r.strokeStyle=v0,r.beginPath(),r.moveTo(l,d(M)),r.lineTo(a-o,d(M)),r.stroke(),r.fillStyle=Nl,r.textAlign="right",r.fillText(M,l-6,d(M));r.textAlign="center",r.textBaseline="bottom",r.fillStyle=Nl;for(let M=0;M<=Bl/60;M++){let y=u(fn-M*60);r.fillText(M?`${M}\u5206\u524D`:"\u3044\u307E",qr(y,l+12,a-o),c-4)}let A=Object.keys(wn).sort((M,y)=>(M===Jt.who)-(y===Jt.who));r.save(),r.beginPath(),r.rect(l,0,a-l-o+6,c),r.clip();for(let M of A){let y=t[M];r.strokeStyle=wn[M][1],r.lineWidth=M===Jt.who?3:1.75,r.beginPath(),y.forEach((f,_)=>{let E=u(g[_]),S=d(qr(f,e,n));_?r.lineTo(E,S):r.moveTo(E,S)}),r.stroke()}r.restore();let x=g.length-1;if(Qr!=null){let M=fn-Bl*(1-qr((Qr-l)/(a-l-o),0,1));for(x=0;x<g.length-1&&g[x]<M;)x++;r.strokeStyle=Ol,r.lineWidth=1,r.beginPath(),r.moveTo(u(g[x]),p),r.lineTo(u(g[x]),c-m),r.stroke()}let h=Object.keys(wn).map(M=>({id:M,v:t[M][x],y:d(qr(t[M][x],e,n))})).sort((M,y)=>M.y-y.y),v=18;for(let M=1;M<3;M++)h[M].y0=h[M].y;let w=-99;for(let M of h)M.l=Math.max(M.y,w+v),w=M.l;if(w-(c-m-4)>0){let M=c-m-4;for(let y of h.reverse())y.l=Math.min(y.l,M),M=y.l-v}for(let M of h){let y=u(g[x]);r.fillStyle="#fff",r.beginPath(),r.arc(y,M.y,6,0,7),r.fill(),r.fillStyle=wn[M.id][1],r.beginPath(),r.arc(y,M.y,4,0,7),r.fill(),r.fillRect(a-o+10,M.l-5,10,10),r.fillStyle=Ol,r.textAlign="left",r.textBaseline="middle",r.font=`${M.id===Jt.who?"700 ":""}13px ${x0}`,r.fillText(`${wn[M.id][0]} ${Math.round(M.v)}`,a-o+24,M.l)}}function gy(){let[i,t,e]=y0(Te("wave")),n=34,s=98,r=20*Jt.speed,a=l=>n+(t-n-s)*(1-(fn-l)/r),c=l=>10+(e-40)*(1-(l+.75)/2.05);i.strokeStyle=v0,i.lineWidth=1,i.beginPath(),i.moveTo(n,e-16),i.lineTo(t-s,e-16),i.stroke(),i.strokeStyle=wn[Jt.who][1],i.lineWidth=3,i.beginPath(),ri.forEach(([l,o],p)=>{p?i.lineTo(a(l),c(o)):i.moveTo(a(l),c(o))}),i.stroke(),i.fillStyle=Ol;for(let l=1;l<ri.length;l++)ri[l][2]!==ri[l-1][2]&&(i.beginPath(),i.arc(a(ri[l][0]),e-16,3,0,7),i.fill());i.textBaseline="middle",i.fillStyle=Ol,i.fillText("\u606F",t-s+10,c(.15)),i.fillText("\u5FC3\u81D3\u306E1\u62CD",t-s+10,e-16),i.fillStyle=Nl,i.textAlign="right",i.fillText("\u5438\u3046",n-4,18),i.fillText("\u5410\u304F",n-4,e-40),i.textAlign="left"}function vy(){Te("rows").innerHTML=Object.keys(wn).map(i=>{let t=Le[i].s;return`<tr><th scope="row">${wn[i][0]}</th><td>${Math.round(t.mean)}</td><td>${Math.round(Le[i].soft)}</td><td>${Math.round(t.effort*100)}%</td></tr>`}).join("")}function Vh(){d0(Te("beat"),Ie.beat,40,200,[40,80,120,160,200]),d0(Te("breath"),Ie.breath,0,60,[0,20,40,60]),gy();let i=`${wn[Jt.who][0]}\uFF1A${h0(Le[Jt.who].s)}`;Te("now").textContent!==i&&(Te("now").textContent=i),Te("more").open&&vy()}var Oh=(i,t)=>{for(let e of Te(i).children)e.setAttribute("aria-pressed",e.dataset.v===String(t))};function bi(){Oh("who",Jt.who),Oh("act",Jt.act),Oh("speed",Jt.speed),Te("hot").setAttribute("aria-pressed",Jt.hot),Te("hill").setAttribute("aria-pressed",Jt.hill),Te("play").textContent=Jt.on?"\u901A\u3057\u3092\u3084\u3081\u308B":"\u901A\u3057\u3067\u898B\u308B";for(let i in jr)jr[i].root.visible=i===Jt.who}var _0=(i,t)=>{Te(i).innerHTML=Object.entries(t).map(([e,n])=>`<button data-v="${e}">${n}</button>`).join("")};_0("who",Object.fromEntries(Object.entries(wn).map(([i,t])=>[i,`<i style="background:${t[1]}"></i>${t[0]}`])));_0("act",Object.fromEntries(Object.entries(Hh).map(([i,t])=>[i,t[0]])));var kl=(i,t)=>Te(i).addEventListener("click",e=>{let n=e.target.closest("button");n&&(t(n.dataset.v),bi())});kl("who",i=>{Jt.who=i,ri.length=0});kl("act",i=>{Jt.act=i,Jt.on=!1,Jt.auto=0});kl("speed",i=>{Jt.speed=+i,ri.length=0});kl("feel",i=>{for(let t in Le)i==="startle"?Le[t].startle(.8):i==="tense"?Le[t].tense(1):Le[t].deep(5)});Te("hot").addEventListener("click",()=>{Jt.hot=!Jt.hot,bi()});Te("hill").addEventListener("click",()=>{Jt.hill=!Jt.hill,bi()});Te("play").addEventListener("click",()=>{Jt.on=!Jt.on,Jt.auto=0,bi()});for(let i of["beat","breath"]){let t=Te(i);t.addEventListener("pointermove",e=>{Qr=e.offsetX}),t.addEventListener("pointerdown",e=>{Qr=e.offsetX});for(let e of["pointerleave","pointercancel"])t.addEventListener(e,()=>{Qr=null})}{let i=Te("cv"),t=null;i.addEventListener("pointerdown",e=>{i.setPointerCapture(e.pointerId),t=e.clientX}),i.addEventListener("pointermove",e=>{t!=null&&(Jt.yaw-=(e.clientX-t)*.009,t=e.clientX)});for(let e of["pointerup","pointercancel"])i.addEventListener(e,()=>{t=null});i.addEventListener("keydown",e=>{let n={ArrowLeft:-.15,ArrowRight:.15}[e.key];n&&(Jt.yaw+=n,e.preventDefault())}),Te("near").addEventListener("click",()=>{Jt.zoom=Jt.zoom===1?.5:1,Te("near").setAttribute("aria-pressed",Jt.zoom!==1)})}function M0(i){Jt.still||requestAnimationFrame(M0);let t=Math.min(.05,(i-kh)/1e3||0);kh=i,!document.hidden&&(m0(t),g0(),(f0-=t)<=0&&(f0=.05,Vh()))}for(let i=0;i<60/Zs;i++){fn+=Zs,Ie.t.push(fn),Ie.act.push("stand");for(let t in Le){let e=Le[t];e.step(Zs,{}),e.soft+=(e.s.breath-e.soft)*(1-Math.exp(-Zs/2)),Ie.beat[t].push(e.s.beat),Ie.breath[t].push(e.soft)}}zh=fn+Zs;window.__h={st:Jt,H:Le,step:m0,draw:g0,ui:Vh,press:bi,men:jr};bi();Vh();l0("frame.bin?v=16").then(i=>{for(let t in wn){let e=i.make(t);e.makeup("bare"),e.look.uInk.value.setRGB(.14,.2,.29),e.look.uTint.value=1,jr[t]=e,Gh.add(e.root)}Jt.on=!Ul.has("still"),bi(),Te("msg").hidden=!0,requestAnimationFrame(t=>{kh=t,M0(t)})}).catch(i=>{console.error(i),Te("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
