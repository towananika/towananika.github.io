(()=>{var Pd=Object.create;var $h=Object.defineProperty;var Dd=Object.getOwnPropertyDescriptor;var Fd=Object.getOwnPropertyNames;var Bd=Object.getPrototypeOf,Nd=Object.prototype.hasOwnProperty;var eu=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var wn=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ud=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Fd(e))!Nd.call(i,s)&&s!==t&&$h(i,s,{get:()=>e[s],enumerable:!(n=Dd(e,s))||n.enumerable});return i};var Sn=(i,e,t)=>(t=i!=null?Pd(Bd(i)):{},Ud(e||!i||!i.__esModule?$h(t,"default",{value:i,enumerable:!0}):t,i));var ll=wn((w2,ol)=>{(function(i){"use strict";let e=(u,g,x)=>u.map((R,y)=>R+g[y]*(x??1)),t=(u,g)=>u.map((x,R)=>x-g[R]),n=(u,g)=>u[0]*g[0]+u[1]*g[1]+u[2]*g[2],s=u=>{let g=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/g,u[1]/g,u[2]/g]},r=(u,g)=>[u[1]*g[2]-u[2]*g[1],u[2]*g[0]-u[0]*g[2],u[0]*g[1]-u[1]*g[0]],a=(u,g,x)=>u.map((R,y)=>R+(g[y]-R)*x),o=(u,g,x)=>u+(g-u)*x,c=(u,g,x)=>Math.max(g,Math.min(x,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(u,g,x){let R=s(a(g,s(e(u,g,.42)),x)),y=n(R,u),h=c(y,-.342,.588),_=s(r(u,[1,0,0])),S=t(R,u.map(T=>T*y)),A=n(S,_)>.02?s(S):_;return s(e(A.map(T=>T*Math.sqrt(1-h*h)),u,h))}function m(u,g){let x=u.q,R=s(x.sp),y=(O,F,z)=>{let V=[Math.cos(F),z||0,-Math.sin(F)],j=n(O,V);return s(t(V,[O[0]*j,O[1]*j,O[2]*j]))},h=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),_=y(R,x.pt||0,(x.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,R,l.lo);let A=s(x.ch),T=y(A,x.tw||0,-(x.pdrop||0)*.5),M=r(T,A),p=s(x.hd);S.che=e(S.wai,A,l.up),S.nec=e(e(S.che,s(a(A,p,.4)),l.neck),M,.008),S.hea=e(e(S.nec,p,l.head*.92),[0,0,1],.012);for(let[O,F]of[["L",1],["R",-1]]){let z=x["g"+O]||0,V=s(x["a"+O]),j=Math.max(0,V[1]+.25);S["sh"+O]=e(e(e(S.che,T,(l.sh-j*.022)*F),A,-.034+j*.05+(x.br||0)*.02),M,z),S["el"+O]=e(S["sh"+O],V,l.ua);let Q=s(x["f"+O]);S["wr"+O]=e(S["el"+O],Q,l.fa),S["fd"+O]=Q,S["ha"+O]=e(S["wr"+O],Q,.075),S["hi"+O]=e(e(S.pel,h,l.hip*F),R,-.03);let Z=s(x["t"+O]),k=s(x["s"+O]);S["kn"+O]=e(S["hi"+O],Z,l.thigh),S["an"+O]=e(S["kn"+O],k,l.shin);let he=x["p"+O],ae=x["y"+O]||0,Y=[Math.sin(ae),0,Math.cos(ae)],le=s(t(Y,[k[0]*n(Y,k)*.3,k[1]*n(Y,k)*.3,k[2]*n(Y,k)*.3])),J=x["d"+O]?s(x["d"+O]):d(k,Y,c(he,0,1)),se=s(r([1,0,0],J));!x["d"+O]&&se[1]>0&&Math.abs(se[1])>.02&&he<.2&&se.forEach((we,ge)=>se[ge]=-we);let xe=n(se,k)<0?se.map(we=>-we):se;S["fw"+O]=J,S["so"+O]=xe,S["tw"+O]=x["e"+O]?s(x["e"+O]):s(e(J,xe,-.62*c(he,0,1)*(k[2]<-.1&&k[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],J,-.052),xe,l.ank),S["ba"+O]=e(e(S["an"+O],J,.098),xe,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],xe,.004),S["b2"+O]=S["to"+O]}let w=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])w=Math.min(w,S[O][1]);u.lo!=null&&(w=u.lo);let D=x.w>=0?o(S.anL[2],S.anR[2],x.w):0,f=Math.cos(u.yaw),v=Math.sin(u.yaw),b=Math.cos(u.bank||0),E=Math.sin(u.bank||0),I=O=>{let F=O[1]-w,z=O[0]*b-F*E,V=O[0]*E+F*b,j=O[2]-D;return[z*f+j*v+g[0],V,-z*v+j*f+g[2]]},C=I([0,0,0]),P=O=>t(I(O),C),N={},G=/^(so|fw|tw|fd)[LR]$/;for(let O in S)N[O]=G.test(O)?P(S[O]):I(S[O]);N.low=w,N.up=P(R),N.left=P(_),N.cu=P(A),N.cl=P(T),N.cf=P(M),N.pf=P(r(_,R)),N.hu=P(p);let W=x.hy||0,q=[Math.sin(W),0,Math.cos(W)],K=n(p,q);return N.hf=P(s(t(q,p.map(O=>O*K)))),N.bodyL=P([1,0,0]),N.ground=[g[0],0,g[2]],N}i.LightJoints={L:l,joints:m},typeof ol<"u"&&ol.exports&&(ol.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var H0=wn((S2,cl)=>{(function(i){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof eu<"u"&&ll();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,d=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*d],br:.25*d});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof cl<"u"&&cl.exports&&(cl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var G0=wn((T2,hl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,d=.062,m=(F,z,V)=>Math.max(z,Math.min(V,F)),u=(F,z,V)=>F+(z-F)*V,g=F=>(F=m(F,0,1),F*F*(3-2*F)),x=F=>(F%1+1)%1,R=F=>{let z=Math.hypot(...F)||1;return F.map(V=>V/z)},y=(F,z,V)=>R(F.map((j,Q)=>u(j,z[Q],V)));function h(F,z){let V=0;for(;V<F.length-2&&F[V+1][0]<=z;)V++;let j=F[V],Q=F[V+1],Z=F[V-1]||[2*j[0]-Q[0],j[1]],k=F[V+2]||[2*Q[0]-j[0],Q[1]],he=Q[0]-j[0],ae=m((z-j[0])/he,0,1),Y=(Q[1]-Z[1])/(Q[0]-Z[0])*he,le=(k[1]-j[1])/(k[0]-j[0])*he,J=ae*ae,se=J*ae;return(2*se-3*J+1)*j[1]+(se-2*J+ae)*Y+(-2*se+3*J)*Q[1]+(se-J)*le}let _={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=F=>Math.min(.62+.205*F,1.6+.051*F),A=F=>Math.min(.95,.59+.055*F),T=5.4,M=(n+s)*.997,p=64,w=.17,D=-.27,f=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function v(F,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},_,F),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:w,b:2,g:!0},R:{z:D,b:22,g:!0}}}}function b(F,z){let V=f[0],j=f[1],Q=g(z),Z=u(V.px,j.px,Q);F.on=!1,F.set=Q,F.f.L.z=w-Z,F.f.R.z=D-Z,F.slope=0,F.load=1,F.f.L.b=u(V.bL,j.bL,Q),F.f.R.b=u(V.bR,j.bR,Q),F.px=Z*F.size}function E(F){F.on=!0,F.t=0,F.ph=.5,F.acc=.9,F.f.L.g=!0,F.f.R.g=!1,F.f.L.len=F.f.L.z+.5,F.f.L.z0=F.f.L.z,F.f.R.u0=.5,F.f.L.b0=null}let I=(F,z,V,j)=>4+1.55*Math.max(0,F-5.5)+Math.atan(z/c)/e+Math.atan(.0049*V*Math.abs(V)/c)/e+j*(j>0?26:17),C=F=>-.05-.27*Math.max(0,F.acc)+.16*Math.max(0,-F.acc)+(F.CL||A(F.v))*.47,P=F=>g(Math.max(0,F.acc)/.5),N=3.9;function G(F,z,V){let j=Math.max(0,z.v)/F.size;F.t+=V,F.v=j,F.acc+=(m((z.a||0)/T,-.6,1)-F.acc)*(1-Math.exp(-V/.1)),F.slope+=((z.slope||0)-F.slope)*(1-Math.exp(-V/.15)),F.tired=z.tired||0;let Q=F.slope;F.SL=u(S(j),Math.min(S(j),Math.max(.6,j/N)),F.on?P(F):0)*F.st.len*(1-.6*Q)*(1-.22*m((Math.abs(z.bend||0)-.35)/.65,0,1)),F.CL=A(j)*(1+1.2*Q)*(1+.1*F.tired),F.sd=m(F.CL/(2*F.SL),.12,.42);let Z=j*V,k=F.ph;F.hit="";let he=z.hop;if(F.pre=0,F.leap){let ae=F.leap;F.sd=ae.c2/2,F.ph+=V*(1-ae.c2)/2/ae.tf,Math.floor(F.ph*2)>ae.n&&(F.leap=null,F.abs=1,F.absT=ae.tf)}else{let ae=m(F.sd*2,.05,.98),Y=x(F.ph*2);if(F.abs&&Y>ae&&(F.abs=0),he&&he.id!==F.did&&F.on){let J=he.d/F.size,se=x(ae-Y),xe=Math.max(0,Math.round(J/F.SL-se)),we=(se+xe)*F.SL;we>.12&&(F.SL*=m(J/we,.84,1.18)),xe===0&&Y<ae&&(F.pre=1,F.preT=he.tf)}F.ph+=Z/(2*F.SL);let le=x(F.ph*2);F.pre&&le>=ae&&(F.leap={tf:he.tf,c2:ae,n:Math.floor(F.ph*2)},F.did=he.id,F.pre=0)}for(let ae of["R","L"]){let Y=ae==="R"?0:.5,le=x(F.ph+Y),J=x(k+Y),se=F.f[ae];le<J&&(se.g=!0,se.out=!1,se.z=C(F),se.z0=se.z,se.len=F.CL,F.hit=ae==="R"?"right":"left",F.n++),se.g&&(se.z-=Z,se.s=m((se.z0-se.z)/se.len,0,1),(se.out||se.z<=se.z0-se.len||le>=Math.max(F.sd,.44))&&(se.g=!1,se.u0=Math.min(le,.6)))}}let W=(F,z)=>(z*15+4*(1-g(F/.25)))*(1-g((F-.3)/.2))+(58+8*z)*Math.pow(g((F-.34)/.86),1.05);function q(F,z,V,j,Q){let Z=Math.atan(Q||0);j-=F*(Q||0);let k,he,ae,Y;do k=z*e-Z,he=F-o*Math.cos(k)+a*Math.sin(k)-V,ae=j-(o*Math.sin(k)+a*Math.cos(k)+.004),Y=Math.hypot(he,ae),z+=.4;while(Y>M&&he<0&&z<p);let le=Y>M;return Y=m(Y,.3,M),{th:(Math.atan2(he,ae)+Math.acos(m((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/e,out:le,kn:180-Math.acos(m((n*n+s*s-Y*Y)/(2*n*s),-1,1))/e,b:k}}function K(F,z){z=z||{};let V=F.st,j=F.v,Q=Math.max(0,F.acc),Z=Math.max(0,-F.acc),k=z.tired||0,he=F.on&&z.dig||0,ae=he*(1-k*.28),Y=P(F),le=F.on?g((he-.62)/.34)*(1-k*.25)*(1-.6*Y):0,J=z.br||0,se=F.slope,xe=F.sd,we=m(j/6.5,0,1.1),ge=x(F.ph),De=f[0],Le=f[1],Re=V.rd||{},ie=We=>u(De[We],Le[We]+(Re[We]||0),F.set),Te=F.on?g(F.t/.42):0,U=Math.cos(t*2*ge),de=F.on?m(.35+j/4,0,1):0,Fe=I(j*F.size,F.acc*T*F.size,z.wind==null?j*F.size:z.wind,se)+V.lean+15*Y+2.2*U*we,Ne=Fe*.93-3*U*we+k*4+ae*1.5-J*2.2,Se=Math.min(Fe*.42,22)-4+k*2.5*(1+Math.sin(t*2*ge)*.8)-J*1.5*(he+k)+V.head,st=.17*de*V.twist*Math.cos(t*(ge-.8))*(1+Q*.5+ae*.2),Ye=-st*(1.75+.95*ae+.45*le+.4*k),ze=F.SL/Math.max(1.2,j),H=x(ge*2),L=m(xe*2,.05,.98),oe=ze*L,Ce=F.leap?F.leap.tf:ze-oe,Me=F.leap?Math.sin(Math.PI*m((H-L)/(1-L),0,1)):0,$=c*Ce/2,re=.835-.085*Q-.012*k,ne=(H-L)/(1-L)*Ce,ce=We=>Math.min(.1,c*We/2*oe/Math.PI*1.1),Ae=Math.min(.05,$*oe/Math.PI*1.25+.006)*V.bounce*(1+k*.3),Ie=g(H/L),X=F.pre?u(Ae,Math.max(Ae,ce(F.preT)),Ie):F.abs?u(Math.max(Ae,ce(F.absT)),Ae,Ie):Ae,me=Math.sin(Math.PI*m(H/L,0,1));F.load=F.on?H<L?1+X*Math.pow(Math.PI/oe,2)/c*me:0:1;let ye=H<L?re-X*me:re+($*ne-c*ne*ne/2)*(F.leap?1:V.bounce);Fe+=3*Me,Ne-=2*Me,Te<1&&(Fe=u(ie("sp"),Fe,Te),Ne=u(ie("ch"),Ne,Te),Se=u(ie("hd"),Se,Te),st=u(ie("pt"),st,Te),Ye=u(ie("tw"),Ye,Te),ye=u(ie("Y"),ye,Te));let _e=H<L?Math.sin(Math.PI*H/L):0,Ee=ge<.5?-1:1,be=Ee*(.022*_e*we+.03*k*Math.sin(Math.PI*H))*Te,Be=Ee*.07*_e*we*Te,ue={w:-1,hy:0,ph:ge,amp:1,roll:0,pt:st,tw:Ye,pdrop:Be,px:F.on?0:F.px||0},Ze=(We,at)=>[We,-Math.cos(at),Math.sin(at)],He=(25+5.6*Math.min(j,7.6))*V.knee*(1-k*.13)+Q*6+ae*(19-15*Y)+le*9+se*90,Ue=(52+10*Math.min(j,7.4))*V.kick*(1-k*.07)-Q*24+ae*8+le*6;for(let[We,at,Pt]of[["R",-1,0],["L",1,.5]]){let mt=F.f[We],Gn=x(ge+Pt),ni=[Math.sin(at*.05),0,Math.cos(.05)],ii=-.03*Math.sin(Fe*e)-Math.sin(st)*r*at,ds=ye-.03*Math.cos(Fe*e),Ut,cn,hn;ue["y"+We]=at*.05;let ps=Dt=>[ni[0]*Math.cos(Dt),-Math.sin(Dt),Math.cos(Dt)];if(mt.g){F.on&&(mt.b=F.n<1&&We==="L"?u(mt.b0=mt.b0==null?mt.b:mt.b0,62,g((mt.s||0)/.95)):W(mt.s||0,Q)+60*se*(1-g((mt.s||0)/.3)));let Dt=q(mt.z,mt.b,ii,ds,se);Ut=Dt.th,cn=Dt.kn,hn=ps(Dt.b),mt.th=Ut,mt.kn=cn,mt.ba=Dt.b,mt.out=Dt.out&&F.on&&mt.z<0,ue["e"+We]=[ni[0],se-.02,1],ue["p"+We]=m(Dt.b/1.1,0,1)}else{let Dt=mt.u=m((Gn-(mt.u0||0))/(1-(mt.u0||0)),0,1),B=.17*de*V.twist*Math.cos(t*(Pt-.8+(at<0,0)))*(1+Q*.5),ee=q(C(F),W(0,Q)+60*se,-.03*Math.sin(Fe*e)-Math.sin(B)*r*at,re-.03,se),ve={th:mt.th,kn:mt.kn};if(ve.th==null){let ot=q(mt.z,mt.b,ii,ds,se);ve.th=mt.th=ot.th,ve.kn=mt.kn=ot.kn}let fe=Math.max(He,ee.th+8),pe=Math.max(Ue,ve.kn+10);Ut=h([[-.1,ve.th+7],[0,ve.th],[.1,ve.th+1-6*le],[.3,u(ve.th,fe,.36-.05*le)],[.55,fe*.94],[.68,fe],[.84,u(fe,ee.th,.45)],[1,ee.th],[1.1,ee.th-9]],Dt),cn=h([[-.1,ve.kn-4],[0,ve.kn],[.14,u(ve.kn,pe,.6-.12*le)],[.36,pe],[.56,pe*.9],[.76,u(pe,ee.kn,.55)],[.92,Math.max(9,u(pe,ee.kn,.97))],[1,ee.kn],[1.1,ee.kn+6]],Dt),Me&&(Gn>.5?(Ut+=20*Me,cn=Math.max(8,cn-6*Me)):(Ut-=9*Me,cn+=16*Me));let ke=mt.ba==null?mt.b*e:mt.ba,qe=ee.b,Oe=.045*Math.sin(Math.PI*m(Dt,0,1)),Ge=0,$e,et;do{let ot=(Ut-cn)*e,je=ot+(88-36*Math.exp(-Dt*9))*e;hn=y(y([ni[0]*.8,-Math.cos(je),Math.sin(je)],ps(ke),1-g(Dt/.22)),ps(qe),g((Dt-.66)/.34)),et=y([ni[0],se-.02,1],hn,g(Dt/.16));let ct=ds-n*Math.cos(Ut*e)-s*Math.cos(ot),Tt=Math.hypot(hn[0],hn[2]),yt=-a*Tt*(hn[2]<0?-1:1);$e=Math.min(ct+yt-l*hn[1],ct+yt+o*hn[1],ct+yt+o*hn[1]+d*et[1])-Oe-se*(ii+n*Math.sin(Ut*e)+s*Math.sin(ot)),$e<0&&(Ut+=Math.min(3,-$e*90),cn+=Math.min(6,-$e*180))}while($e<-.001&&++Ge<14);ue["p"+We]=.2,ue["e"+We]=et}ue["d"+We]=hn,ue["t"+We]=Ze(-at*.05+at*.03*k,Ut*e),ue["s"+We]=Ze(-at*.015,(Ut-cn)*e);let yi=Math.cos(t*(Gn-.29)),Mn=yi*(1+.3*ae*(1-yi*yi)),Hi=-at*(z.bend||0),Gi=(14+26*we+Q*15+ae*25+le*12)*V.arm*(1-k*.16)*(Hi>0?1+.22*Hi:1+.32*Hi),ir=O(F,We),si=-13-27*Y+Gi*(1-.24*Y)*Mn+(Mn>0?3:0)-4*ae,ms=93+V.elbow+(11+24*ae)*Math.max(0,Mn)+11*Math.min(0,Mn)-14*Math.exp(-Math.pow((Mn+.1)/.35,2))-k*6-ae*10*Math.max(0,-Mn),sr=.16+.12*Math.max(0,-Mn)+k*.16+V.out+.12*Math.max(0,Hi)+.2*Me,gs=F.on?g(F.t/.3):0;si=u(ir[0],si,gs),sr=u(ir[1],sr,gs),ms=u(ir[2],ms,gs);let na=(si+ms)*e;si*=e,ue["a"+We]=[at*sr,-Math.cos(si),Math.sin(si)],ue["f"+We]=[-at*u(.05,.42,m(.5+Mn*.5,0,1))*u(.3,1,gs),-Math.cos(na),Math.sin(na)],ue["g"+We]=Mn*.03*we}return ue.br=J*.9+k*.7+he*.25,ue.lo=-ye,ue.sp=[be,Math.cos(Fe*e),Math.sin(Fe*e)],ue.ch=[-be*.7+(z.turn||0),Math.cos(Ne*e),Math.sin(Ne*e)],ue.hd=[be*.3+Math.sin(t*ge)*(.03*k+.05*k*he),Math.cos(Se*e),Math.sin(Se*e)],ue}let O=(F,z)=>f[0].arm["a"+z].map((V,j)=>u(V,f[1].arm["a"+z][j]+(F.st.rd&&j!==1?j?F.st.rd.el||0:(z==="L"?-1:1)*(F.st.rd.arm||0):0),F.set));i.LightStride={create:v,stand:b,go:E,step:G,pose:K,STYLE:_,AMAX:T,stepLen:S,contact:A,lean:I},typeof hl<"u"&&hl.exports&&(hl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var V0=wn((E2,ul)=>{(function(i){"use strict";let e={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=t.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let d=a(c),m=e[c][0],u=Math.max(0,Math.min(m-1.001,l*e[c][2])),g=Math.floor(u),x=u-g,R=h=>(d[g*s+h]+(d[(g+1)*s+h]-d[g*s+h])*x)/126,y={pL:0,pR:0};return t.forEach((h,_)=>{y[h]=[R(_*3),R(_*3+1),R(_*3+2)]}),n.forEach((h,_)=>{y[h]=R(t.length*3+_)*2}),y}i.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof ul<"u"&&ul.exports&&(ul.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var W0=wn((R2,fl)=>{(function(i){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,_)=>Object.assign({},_==="body"?e:_==="wear"?n:t,(s[h]||{})[_]);function a(h,_){let S=Math.pow(h.H/159,.35),A=_.leftUpperLeg[1],T=_.leftFoot[1],M=_.leftLowerLeg[1],p=_.neck[1],w=_.head[1],D=(h.H/100-S*(1.59-w)-T*S)/((M-T)*h.leg*h.shin+(A-M)*h.leg+(p-A)*h.tor+(w-p)*h.nk),f=(S+D)/2,v={hips:[D*h.hi*1.045,D*h.tor,D*(1+(h.hi-1)*.8)],spine:[D*h.wa*1.03,D*h.tor,D*(1+(h.wa-1)*.9)],chest:[D*(h.wa+h.ch)/2*1.05,D*h.tor,D*h.ch*1.05],upperChest:[D*h.ch*1.05,D*h.tor,D*h.ch*1.05],neck:[D*(1+(h.ch-1)*.4),D*h.nk,D],head:[S,S,S]};for(let b of["left","right"])v[b+"Shoulder"]=[D*(1+(h.sh-h.ch)*2.2+(h.ch-1)),D,D],v[b+"UpperArm"]=[D*h.arm,D*h.gA,D*h.gA],v[b+"LowerArm"]=[D*h.arm,D*h.gF,D*h.gF],v[b+"Hand"]=[f,f,f],v[b+"UpperLeg"]=[D*h.gT,D*h.leg,D*h.gT],v[b+"LowerLeg"]=[D*h.gC,D*h.leg*h.shin,D*h.gC],v[b+"Foot"]=v[b+"Toes"]=[S,S,S];return v}let o=(h,_,S)=>{let A=a(r(h,"body"),_),T=_.leftUpperLeg[1],M=_.leftLowerLeg[1],p=_.leftFoot[1];return((T-M)*A.leftUpperLeg[1]+(M-p)*A.leftLowerLeg[1]+p*A.leftFoot[1])/T/S};function c(h,_,S,A,T){let M=a(r(h,"body"),A),p=o(h,A,T),w=_.length,D={},f=[],v=[];_.forEach((K,O)=>{D[K]=O,f[O]=S[K]==null?-1:D[S[K]],v[O]=M[K].map(F=>F/T)});let b=_.map(K=>A[K]),E=_.map(()=>[0,0,0]),I=["left","right"].map(K=>({u:D[K+"UpperLeg"],l:D[K+"LowerLeg"],f:D[K+"Foot"],t:D[K+"Toes"],b:[A[K+"Toes"][0],0,A[K+"Toes"][2]]})),C=(K,O,F)=>{let z=O*12,V=[0,0,0];for(let j=0;j<3;j++)V[j]=K[z+j*4]*F[0]+K[z+j*4+1]*F[1]+K[z+j*4+2]*F[2]+K[z+j*4+3];return V},P=(K,O,F)=>{let z=O*12,V=b[O];for(let j=0;j<3;j++)K[z+j*4+3]=F[j]-(K[z+j*4]*V[0]+K[z+j*4+1]*V[1]+K[z+j*4+2]*V[2])},N=(K,O,F,z)=>{let V=O*12,j=F[1]*z[2]-F[2]*z[1],Q=F[2]*z[0]-F[0]*z[2],Z=F[0]*z[1]-F[1]*z[0],k=F[0]*z[0]+F[1]*z[1]+F[2]*z[2],he=1/(1+k),ae=[k+j*j*he,j*Q*he-Z,j*Z*he+Q,j*Q*he+Z,k+Q*Q*he,Q*Z*he-j,j*Z*he-Q,Q*Z*he+j,k+Z*Z*he];for(let Y=0;Y<3;Y++){let le=K[V+Y],J=K[V+4+Y],se=K[V+8+Y];for(let xe=0;xe<3;xe++)K[V+xe*4+Y]=ae[xe*3]*le+ae[xe*3+1]*J+ae[xe*3+2]*se}},G=(K,O)=>[K[0]-O[0],K[1]-O[1],K[2]-O[2]],W=K=>Math.hypot(K[0],K[1],K[2]),q=K=>{let O=W(K)||1;return[K[0]/O,K[1]/O,K[2]/O]};return K=>{let O=I.map(V=>C(K,V.u,b[V.u])),F=I.map(V=>C(K,V.f,V.b));for(let V=0;V<w;V++){let j=V*12,Q=f[V],Z=b[V],k=E[V];if(Q<0){let he=C(K,V,Z);k[0]=he[0],k[1]=he[1],k[2]=he[2]}else{let he=Q*12,ae=b[Q];for(let Y=0;Y<3;Y++)k[Y]=E[Q][Y]+K[he+Y*4]*(Z[0]-ae[0])+K[he+Y*4+1]*(Z[1]-ae[1])+K[he+Y*4+2]*(Z[2]-ae[2])}for(let he=0;he<3;he++)for(let ae=0;ae<3;ae++)K[j+he*4+ae]*=v[V][ae];P(K,V,k)}let z=[0,1,2].map(V=>(p*(O[0][V]+O[1][V])-E[I[0].u][V]-E[I[1].u][V])/2);for(let V=0;V<w;V++)for(let j=0;j<3;j++)E[V][j]+=z[j],K[V*12+j*4+3]+=z[j];return I.forEach((V,j)=>{let Q=E[V.u],Z=E[V.l],k=E[V.f],he=C(K,V.f,V.b),ae=W(G(Z,Q)),Y=W(G(k,Z)),le=[0,1,2].map(U=>p*F[j][U]+k[U]-he[U]),J=G(le,Q),se=Math.min(W(J),(ae+Y)*.9998),xe=q(J),we=G(Z,Q),ge=we[0]*xe[0]+we[1]*xe[1]+we[2]*xe[2],De=q(we.map((U,de)=>U-xe[de]*ge)),Le=(ae*ae+se*se-Y*Y)/(2*se),Re=Math.sqrt(Math.max(0,ae*ae-Le*Le)),ie=Q.map((U,de)=>U+xe[de]*Le+De[de]*Re),Te=Q.map((U,de)=>U+xe[de]*se);N(K,V.u,q(G(Z,Q)),q(G(ie,Q))),N(K,V.l,q(G(k,Z)),q(G(Te,ie))),P(K,V.u,Q),P(K,V.l,ie);for(let U of[V.f,V.t])for(let de=0;de<3;de++)K[U*12+de*4+3]+=Te[de]-k[de]}),K}}let l=h=>{let _=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/_,h[1]/_,h[2]/_]},d=(h,_,S)=>l(h.map((A,T)=>A+(_[T]-A)*S));function m(h,_){let S=r(_,"move"),A=Object.assign({},h),T=Math.PI/180;for(let[w,D]of[["L",1],["R",-1]])A["a"+w]=d([D*.2,-.97,.05],h["a"+w],S.arm),A["f"+w]=d([D*.05,-.96,.27],h["f"+w],S.arm);A.sp=d([0,1,0],h.sp,S.body),A.ch=d([0,1,0],h.ch,S.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let M=S.head*T,p=A.hy;A.hd=l(h.hd.map((w,D)=>w+[Math.sin(p),0,Math.cos(p)][D]*Math.tan(M)));{let w=Math.hypot(A.hd[0],A.hd[2]),D=Math.atan2(w,A.hd[1]),f=26*T,v=f*Math.tanh(D/f),b=w>1e-4?Math.sin(v)/w:0;A.hd=[A.hd[0]*b,Math.cos(v),A.hd[2]*b]}return A}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),g=(h,_,S)=>{let A=Object.assign({},h);for(let T in _){let M=_[T],p=h[T];A[T]=Array.isArray(M)?Array.isArray(p)?l(p.map((w,D)=>w+(M[D]-w)*S)):M:typeof p=="number"||p==null?(p||0)+(T==="hy"||T==="pt"||T==="tw"?u(M-(p||0)):M-(p||0))*S:M}return A},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},R=null;function y(h,_,S){let A=i.LightActs,T=r(_,"move"),M=A.secs("wait"),p=1.6,w=(S*T.tempo+40-T.late)%(M+p),D=Math.min(1,w/1.2,Math.max(0,M-w)/1.2);if(D<=0)return h;let f=D*D*(3-2*D),v=A.at("wait",w),b=Object.assign({},h);R=R||A.at("wait",0);for(let E in x){let I=f*x[E]*(E==="sp"||E==="ch"?T.body:E==="hd"?1:T.arm);b[E]=l(h[E].map((C,P)=>C+(v[E][P]-R[E][P])*I))}return b.hy=(h.hy||0)+.5*Math.tanh(u(v.hy-R.hy)*T.turn/.5)*f,b.tw=(h.tw||0)+u(v.tw-R.tw)*f*T.body*.6,b}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:g,sway:y},typeof fl<"u"&&fl.exports&&(fl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var X0=wn((C2,dl)=>{(function(i){"use strict";let t=Math.PI*2,n=(h,_,S)=>Math.max(_,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,_)=>({wear:_||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,_)=>{let S=Math.cos(_),A=Math.sin(_),T=h[1]*S-h[2]*A;h[2]=h[1]*A+h[2]*S,h[1]=T};function d(h,_,S,A){let T=Math.max(1,Math.ceil(A/.006)),M=A/T,p=t*a.f,w=_.on&&_.v>.8?n(_.load,0,4)-1:0,D=_.tired||0;for(let I=0;I<T;I++)h.sv+=(w*9.8-p*p*h.s-2*a.z*(1-D*.3)*p*h.sv)*M,h.s+=h.sv*M,h.h+=(h.s-h.h)*(1-Math.exp(-M/.045));let f=Math.PI/180,v=n(h.s,-.035,.045),b=n(h.h,-.035,.045),E=1+D*.4;l(S.ch,v*a.chest*E*f),l(S.hd,b*a.nod*E*f);for(let I of r)S["f"+I][1]-=v*a.arm;return h.br=-v*a.sh,S}function m(h,_,S,A,T){let M=h.o,p=M.l;h.a||(h.a=_.slice());let w=Math.max(1,Math.ceil(T/.008)),D=T/w,f=h.a,v=0;for(let b=0;b<3;b++)v=Math.max(v,Math.abs(_[b]-f[b]));if(v>.5){h.a=_.slice();return}h.w||(h.w=h.x.map(b=>b.map((E,I)=>E+f[I])));for(let b=1;b<=w;b++){let E=_.map((C,P)=>f[P]+(C-f[P])*b/w),I=E;for(let C=0;C<2;C++){let P=h.w[C],N=h.v[C],G=P.slice();for(let q=0;q<3;q++){let K=E[q]-(q===1?p*(C+1):0),O=(q===1?-9.8:0)+S[q]*M.drag*(1+C*.35)-A[q]-M.c*N[q]-M.k*(P[q]-K);N[q]+=O*D,P[q]+=N[q]*D}let W=Math.hypot(P[0]-I[0],P[1]-I[1],P[2]-I[2])||1;if(W>p)for(let q=0;q<3;q++)P[q]=I[q]+(P[q]-I[q])*p/W;for(let q=0;q<3;q++)N[q]=n((P[q]-G[q])/D,-9,9);I=P}}h.a=_.slice();for(let b=0;b<2;b++)for(let E=0;E<3;E++)h.out[b][E]=h.w[b][E]-_[E]+(E===1?p*(b+1):0)}let u=(h,_)=>h>0?_*Math.tanh(h/_):h;function g(h,_,S){h.out.forEach((A,T)=>{let M=h.o.l/.17*(T+1),p=A[0]*_+A[2]*S,w=A[0]*S-A[2]*_,D=u(p,.022*M),f=Math.sign(w)*u(Math.abs(w),.055*M);A[0]=D*_+f*S,A[2]=D*S-f*_,A[1]=u(A[1],.03*M+.6*Math.max(0,-D))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function R(h,_,S,A){let T=Math.max(S,x.idle),M=Math.hypot(_[0],_[2]),p=Math.min(1,A*6),w=h.flow;if(M>.05){w[0]+=(_[0]/M-w[0])*p,w[1]+=(_[2]/M-w[1])*p;let f=Math.hypot(w[0],w[1])||1;w[0]/=f,w[1]/=f}w[2]=(w[2]+A*(x.wave[0]+x.wave[1]*T)/Math.sqrt(h.wear.topW))%(t*100);let D=f=>x.max*T*T/(T*T+x.half*f);h.flap[0]+=(D(h.wear.topW)-h.flap[0])*p,h.flap[1]+=(D(h.wear.legW)*.8-h.flap[1])*p,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function y(h,_,S,A,T,M){if(!T)return h;let p=_.v*(_.size||1),w=Math.sin(A),D=Math.cos(A),f=_.wf==null?p:_.wf,v=_.ws||0,b=Math.hypot(f,v),E=b*f,I=b*v,C=[-w*E+D*I,.1*E,-D*E-w*I],P=(_.acc||0)*5.4,N=_.al||0,G=[w*P+D*N,0,D*P-w*N],W=h.tm=(h.tm||Math.random()*9)+T,q=b*b*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(C[1]+=q,C[0]+=D*q*.6,C[2]-=w*q*.6,m(h.hair,S.hea,C,G,T),g(h.hair,w,D),m(h.cloth,S.pel,C,G,T),R(h,C,b,T),M===0)return h;let K=_.tired||0,O=_.slope||0,F=n(_.load||0,0,4)/3.4,z=_.on&&p>.5?1:0;return r.forEach((V,j)=>{let Q=_.f[V],Z=Q.g&&z,k=Q.s||0,he=Q.u||0,ae=h.act[V],Y=h.sh[V],le=(De,Le,Re)=>s((Re-De)/(Le-De)),J=1+.3*Math.max(0,_.acc),se=z?Z?[F*(1.05-le(.4,.95,k))*J+Math.max(0,-O)*2.5,.6*(1-le(.1,.6,k)),F*(.35+.75*le(.15,.55,k))*J+Math.max(0,O)*2.5]:[.3*le(.6,.85,he)+.2*(1-le(.1,.4,he)),.85*le(.6,.85,he),.35*le(.8,1,he)]:[_.set*.6,_.set*.3,_.set*.6];for(let De=0;De<3;De++){let Le=n(se[De],0,1.15);ae[De]+=(Le-ae[De])*(1-Math.exp(-T/(Le>ae[De]?.022:.05)))}if(Z&&!h.was[V]){let De=a.shake[2]*n(p/6.5,0,1.2)*(1+K*.25-O*2);Y[1]-=De,Y[3]-=De*.8}h.was[V]=Z;let xe=Math.max(1,Math.ceil(T/.004)),we=T/xe;for(let De=0;De<xe;De++)for(let Le of[0,2]){let Re=Le?ae[2]:Math.max(ae[0],ae[1]),ie=t*(a.shake[0]+4*Re);Y[Le+1]+=(-ie*ie*Y[Le]-2*(a.shake[1]+.2*Re)*ie*Y[Le+1])*we,Y[Le]+=Y[Le+1]*we}let ge=M??1;for(let De=0;De<3;De++){let Le=h.mu[j*4+De],Re=Y[De===2?2:0]*ge;Le[0]=a.bulge[De]*ae[De]*ge,Le[1]=w*Re*-.35,Le[2]=Re,Le[3]=D*Re*-.35}}),h}i.LightWeight={create:c,body:d,soft:y,P:a,F:x},typeof dl<"u"&&dl.exports&&(dl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Y0=wn((L2,pl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,d=.62,m=(w,D,f)=>Math.max(D,Math.min(f,w)),u=(w,D,f)=>w+(D-w)*f,g=w=>(w=m(w,0,1),w*w*(3-2*w)),x=w=>(w%1+1)%1;function R(w,D){let f=0;for(;f<w.length-2&&w[f+1][0]<=D;)f++;let v=w[f],b=w[f+1],E=w[f-1]||[2*v[0]-b[0],v[1]],I=w[f+2]||[2*b[0]-v[0],b[1]],C=b[0]-v[0],P=m((D-v[0])/C,0,1),N=(b[1]-E[1])/(b[0]-E[0])*C,G=(I[1]-v[1])/(I[0]-v[0])*C,W=P*P,q=W*P;return(2*q-3*W+1)*v[1]+(q-2*W+P)*N+(-2*q+3*W)*b[1]+(q-W)*G}let y={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=w=>.36+.24*w,_=(w,D)=>({ph:.1,k:0,v:0,SL:.6,size:D||1,st:Object.assign({},y,w),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(w,D,f,v){D=Math.max(0,D)/w.size,w.v=D,w.k+=((D>.12?1:0)-w.k)*(1-Math.exp(-f/.22)),w.slope+=((v||0)-w.slope)*(1-Math.exp(-f/.3)),w.SL=h(D)*w.st.len*(1-.5*Math.abs(w.slope));let b=w.ph;w.ph+=D*f/(2*w.SL),w.hit="";for(let[E,I]of[["right",0],["left",.5]])x(w.ph+I)<x(b+I)&&(w.hit=E)}let A=w=>w<.09?-17*(1-g(w/.09)):w<.36?0:52*Math.pow(g((w-.36)/.36),1.15);function T(w,D){let f=D*e;return f<0?[w-c+c*Math.cos(f)+a*Math.sin(f),a*Math.cos(f)-c*Math.sin(f)]:[w+o-o*Math.cos(f)+a*Math.sin(f),o*Math.sin(f)+a*Math.cos(f)]}function M(w,D,f,v){let b=w-f,E=v-D,I=Math.hypot(b,E);return I=m(I,.3,l),{th:(Math.atan2(b,E)+Math.acos(m((n*n+I*I-s*s)/(2*n*I),-1,1)))/e,kn:180-Math.acos(m((n*n+s*s-I*I)/(2*n*s),-1,1))/e}}function p(w,D){let f=w.st,v=w.k,b=x(w.ph),E=2*w.SL,I=w.slope,C=Math.cos(t*b),P=D||0,N=u(.862,.853+.021*f.bounce*Math.cos(t*2*(b-.31))-Math.max(0,I)*.05,v),G=.085*f.twist*v*Math.cos(t*(b-.98)),W=-G*.9,q=f.sp+2.2*v+I*40,K=q*.6-1.2*P,O=-.017*v*Math.sin(t*(b+0)),F=.05*v*Math.sin(t*(b-.04)),z={w:-1,hy:0,ph:b,amp:1,roll:0,pt:G,tw:W,pdrop:-F,px:0},V=(k,he)=>[k,-Math.cos(he),Math.sin(he)],j=N-.03,Q=.5*d*E*.98;w.load=1;for(let[k,he,ae]of[["R",-1,0],["L",1,.5]]){let Y=x(b+ae),le=-Math.sin(G)*r*he-.03*Math.sin(q*e),J=w.f[k],se,xe,we,ge=U=>{let de=A(U),Fe=T(Q-U*E-.035,de),Ne=I*Fe[0];return Object.assign(M(Fe[0],Fe[1]+Ne,le,j),{b:de})};if(J.g=Y<d,Y<d){let U=ge(Y);se=U.th,xe=U.kn,we=U.b,J.s=Y/d}else{let U=(Y-d)/(1-d),de=ge(d),Fe=ge(d-.03),Ne=ge(0),Se=T(Q-.035,-17),st=(de.kn-Fe.kn)/.03*(1-d),Ye=(de.th-Fe.th)/.03*(1-d),ze=Math.max(60,de.kn+14)+Math.max(0,I)*90;xe=R([[-.12,de.kn-st*.12],[0,de.kn],[.32,ze],[.55,ze*.78],[.8,u(ze,Ne.kn,.72)],[1,Ne.kn],[1.1,Ne.kn+2]],U),se=R([[-.12,de.th-Ye*.12],[0,de.th],[.32,u(de.th,Ne.th+6,.62)],[.62,Ne.th+6+Math.max(0,I)*60],[.85,Ne.th+3],[1,Ne.th],[1.1,Ne.th-2]],U),we=u(u(de.b,4,g(U/.5)),-17,g((U-.45)/.5)),J.s=1,J.u=U}let De=M(-.02+he*.012,a,le,j);se=u(De.th,se,v),xe=u(De.kn,xe,v),we=u(0,we,v);let Le=we*e-Math.atan(I)*(Y<d?1:.5);z["t"+k]=V(he*u(.03,-.045,v)-O*.4,se*e),z["s"+k]=V(he*-.012*v-O*.4,(se-xe)*e),z["d"+k]=[Math.sin(he*.09)*Math.cos(Le),-Math.sin(Le),Math.cos(Le)];{let U=Y<d?1-g((we-2)/-6):1-g((Y-d)/.12),de=z["d"+k];z["e"+k]=[u(de[0],he*.09,U),u(de[1],I,U),u(de[2],1,U)]}z["p"+k]=0,z["y"+k]=he*.09;let Re=Math.cos(t*(Y-.52)),ie=(Re>0?17:21)*Re*f.arm*v-3,Te=14+f.elbow+(Re>0?17:5)*Re*v*f.arm+3;z["a"+k]=[he*(.15+f.out),-Math.cos(ie*e),Math.sin(ie*e)],z["f"+k]=[he*-.02,-Math.cos((ie+Te)*e),Math.sin((ie+Te)*e)],z["g"+k]=.01*Re*v}z.br=P*.35,z.lo=-N,z.sp=[O,Math.cos(q*e),Math.sin(q*e)],z.ch=[-O*.9,Math.cos(K*e),Math.sin(K*e)];let Z=f.hd+1.2*v*Math.cos(t*2*(b-.1));return z.hd=[O*.3,Math.cos(Z*e),Math.sin(Z*e)],z}i.LightGait={create:_,step:S,pose:p,stepLen:h,SD:d},typeof pl<"u"&&pl.exports&&(pl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Wr=wn((O2,_l)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=typeof _l<"u"&&_l.exports,s=n?ll():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(C,P){let N=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(C,P)}finally{Object.assign(s.L,N)}}let o=(C,P,N)=>Math.max(P,Math.min(N,C)),c=(C,P,N)=>C+(P-C)*N,l=C=>(C=o(C,0,1),C*C*(3-2*C)),d=C=>(C%1+1)%1,m=(C,P)=>1-Math.exp(-C/P);function u(C,P,N,G,W){let q=2/G,K=q*W,O=1/(1+K+.48*K*K+.235*K*K*K),F="~"+P,z=C[P]-N,V=((C[F]||0)+q*z)*W;C[F]=((C[F]||0)-q*V)*O,C[P]=N+(z+V)*O}let g=(C,P,N)=>C.map((G,W)=>G+P[W]*(N??1)),x=(C,P)=>C.map((N,G)=>N-P[G]),R=(C,P)=>C[0]*P[0]+C[1]*P[1]+C[2]*P[2],y=C=>Math.hypot(C[0],C[1],C[2]),h=C=>{let P=y(C)||1;return C.map(N=>N/P)},_=(C,P)=>[C[1]*P[2]-C[2]*P[1],C[2]*P[0]-C[0]*P[2],C[0]*P[1]-C[1]*P[0]],S=(C,P,N)=>C.map((G,W)=>G+(P[W]-G)*N);function A(C,P){P=d(P);let N=C.length,G=N-1;for(let J=0;J<N;J++)C[J][0]<=P&&(G=J);P<C[0][0]&&(G=N-1);let W=J=>{let se=Math.floor(J/N),xe=C[(J%N+N)%N];return[xe,xe[0]+se]},[q,K]=W(G),[O,F]=W(G+1),[z,V]=W(G-1),[j,Q]=W(G+2),Z=P<K?P+1:P,k=F-K,he=(Z-K)/k,ae=he*he,Y=ae*he,le=[];for(let J=1;J<q.length;J++){let se=(q[J]-z[J])/(K-V),xe=(O[J]-q[J])/k,we=(j[J]-O[J])/(Q-F),ge=(Re,ie,Te,U)=>Re*ie<=0?0:(Te+U)*3/((2*U+Te)/Re+(U+2*Te)/ie),De=ge(se,xe,K-V,k)*k,Le=ge(xe,we,k,Q-F)*k;le.push((2*Y-3*ae+1)*q[J]+(Y-2*ae+he)*De+(-2*Y+3*ae)*O[J]+(Y-ae)*Le)}return le}function T(C,P,N,G,W){let q=x(P,C),K=h(q),O=o(y(q),Math.abs(N-G)+.02,(N+G)*.9995),F=(N*N+O*O-G*G)/(2*N*O),z=Math.sqrt(Math.max(0,1-F*F)),V=h(x(W,K.map(k=>k*R(W,K)))),j=g(K.map(k=>k*F),V,z),Q=j.map(k=>k*N),Z=K.map(k=>k*O);return[j,h(x(Z,Q))]}let M=(C,P,N)=>{let G=[Math.cos(P),N||0,-Math.sin(P)];return h(x(G,C.map(W=>W*R(C,G))))};function p(C,P,N){let G=h(C.sp),W=h(C.ch),q=M(W,C.tw||0,-(C.pdrop||0)*.5),K=_(q,W),O=Math.max(0,N[1]+.25);return g(g(g(g(G.map(F=>F*r.lo),W,r.up),q,(r.sh-O*.022)*P),W,-.034+O*.05+(C.br||0)*.02),K,C[P>0?"gL":"gR"]||0)}function w(C,P){let N=h([Math.cos(C.pt||0),C.pdrop||0,-Math.sin(C.pt||0)]);return g(N.map(G=>G*r.hip*P),h(C.sp),-.03)}function D(C,P,N,G){let W=h(x(N,[P*.15,.35,0])),q=W;for(let K=0;K<4;K++)[W,q]=T(p(C,P,W),N,r.ua,r.fa,G);return[W,q]}function f(C,P,N){if(N<=0)return C;if(N>=1)return P;let G=Object.assign({},C);for(let W in P){let q=C[W],K=P[W];G[W]=Array.isArray(K)?Array.isArray(q)?h(S(q,K,N)):K:typeof K=="number"?c(typeof q=="number"?q:K,K,N):K}return G}let v=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,b=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function E(C){let P=C.size||1,N=C.off||[0,0,0],G=C.tip||0,W=C.bank||0,q=Math.atan(C.slope||0),K=C.yaw||0,O=C.at||[0,0,0],F=Math.cos(G),z=Math.sin(G),V=Math.cos(W),j=Math.sin(W),Q=Math.cos(q),Z=Math.sin(q),k=Math.cos(K),he=Math.sin(K),ae=Y=>{let[le,J,se]=Y;return[J,se]=[J*F-se*z,J*z+se*F],[le,J]=[le*V+J*j,J*V-le*j],[J,se]=[J*Q+se*Z,se*Q-J*Z],[le*k+se*he,J,se*k-le*he]};return{dir:ae,pt:Y=>g(ae([(Y[0]+N[0])*P,(Y[1]+N[1])*P,(Y[2]+N[2])*P]),O)}}function I(C,P){let N=a({q:C,yaw:0,lo:0,bank:0},[0,0,0]),G={};for(let W in N)G[W]=b.test(W)?P.pt(N[W]):v.test(W)?P.dir(N[W]):N[W];return G}i.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:d,ease:m,soft:u,add:g,sub:x,dot:R,len:y,norm:h,cross:_,lerp:S,loop:A,reach:T,arm:D,hip:w,shoulder:p,blend:f,frame:E,place:I,joints:a},n&&(_l.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var tf=wn((z2,bl)=>{(function(i){"use strict";let e=typeof bl<"u"&&bl.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(T,M)=>{let p=n[M],w=T.frame*T.frame,D=r[M]?T.muU:T.muL,f=Math.max(.25,T.fat*(1+T.low*s[M]));return[p[0]*w,p[1]*D,p[2]*f,p[3]*(.75+.25*w)]},d=T=>T.reduce((M,p)=>M+p,0),m=T=>T[0]*t.bone+T[1]*t.mus+T[2]*t.fat+T[3]*t.org,u=T=>{T=Object.assign({},a,T);let M={};for(let p in n)M[p]=Math.sqrt(d(l(T,p))/d(n[p]))*(p==="hi"&&T.pel||1);return M},g={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},R={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},y=[.4151,.5754,.4559,.3612,.4416];function h(T){T=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,T);let M=T.H/c,p={nk:1,tor:T.tor,arm:T.arm,leg:T.leg,shin:T.leg*T.shin},w={},D=[0,0,0,0],f=0,v=0,b=x[T.sex],E=R[T.sex]||y;for(let z in g){let[V,j,Q]=g[z],Z=b?b[z]:V,k=j?j.split(" "):null,he=k?k.map(se=>l(T,se)):[[.15,.25,.12,.48]],ae=k?k.map(se=>n[se]):he,Y=d(ae.map(m)),le=(z==="head"?Math.pow(M,1.05):M*M*M)*p[Q]*(z==="trunk"?.6+.4*T.sh:1),J=o*Z/100*le*d(he.map(m))/Y;w[z]=J,f+=J,[t.bone,t.mus,t.fat,t.org].forEach((se,xe)=>{let we=o*Z/100*le*d(he.map(ge=>ge[xe]))*se/Y;D[xe]+=we,xe===1&&(z==="thigh"||z==="shank")&&(v+=we)})}let I=.353*T.leg,C=.415*T.leg*T.shin,P=.101,N=.47*T.tor,G=T.H/100/(1.59+(I+C-.768)+(N-.47)),W=(P+C+I)*G,q=W+N*G,K={head:q+.17*G,trunk:q-E[0]*(N+.03)*G,upperArm:q-(.05+E[1]*.22*T.arm)*G,foreArm:q-(.05+.22*T.arm+E[2]*.215*T.arm)*G,hand:q-(.05+.435*T.arm+.05)*G,thigh:W-E[3]*I*G,shank:(P+C*(1-E[4]))*G,foot:.04},O=0;for(let z in w)O+=w[z]*K[z];let F=v/(.55*M);return{mass:f,height:T.H/100,bmi:f/Math.pow(T.H/100,2),com:O/f,leg:W,radius:.19*M*T.sh,fat:D[2]/f,muscle:D[1]/f,power:F/f,parts:w,tissue:{bone:D[0],muscle:D[1],fat:D[2],other:D[3]}}}let _=h({}).power,S=T=>{let M=h(T);return M.power/=_,M},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:A,DEN:t},e&&(bl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var nf=wn((H2,Ml)=>{(function(i){"use strict";let e=typeof Ml<"u"&&Ml.exports,t=e?Wr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,d={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,u=(S,A)=>S<A?S/A*l:l+(S-A)/(1-A)*(1-l),g=(S,A,T)=>r(d[S],u(s(A),T))[0]/m,x=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function R(S,A,T,M){M=M||{};let p=A.v*(A.size||1),w=A.on&&p>.5?a((p-.5)/1.8):0,D=n(.62+.13*p,.6,1.5)*.92,f=n((M.acc||0)/4,-1,1),v=M.slope||0;for(let[b,E]of[["R",0],["L",.5]]){let I=s(A.ph+E),C=A.sd||.3,P=I>.8||I<.2?D:.55+.45*D,N=S.act[b],G=F=>g(F,I,C)*P,W=Math.cos(t.TAU*(I-.29)),q=-Math.sin(t.TAU*(I-.29)),K=I<C?Math.sin(Math.PI*I/C):0,O=[G("glut")*(1+.4*Math.max(0,f)+2.5*Math.max(0,v)),G("quad")*(1+.35*Math.max(0,-f)+1.5*Math.abs(v)),G("ham")*(1+.3*Math.max(0,f)),G("calf")*(1+.35*Math.max(0,f)+1.8*Math.max(0,v)),G("shin"),G("psoas")*(1+.3*Math.max(0,f)),.12+.38*D*Math.max(0,q-.3*W),.12+.45*D*Math.max(0,-q+.3*W),.28+.18*D*Math.max(0,W),.1+.25*D*Math.max(0,-q),.18+.4*D*K,.15+.35*D*Math.max(0,Math.sin(t.TAU*I))];for(let F=0;F<c;F++){let z=n(O[F],0,1)*w+.04*(1-w);N[F]+=(z-N[F])*(1-Math.exp(-T/(z>N[F]?.02:.045)))}}return S}let y=(S,A)=>{for(let T of["L","R"])for(let M=0;M<c;M++)S.act[T][M]+=(.04-S.act[T][M])*(1-Math.exp(-A/.15))},h=(S,A,T)=>{let M=n(1-Math.abs(S-A)/T,0,1);return M*M*(3-2*M)};function _(S,A,T,M,p,w){let D=Math.abs(S),f=a(M*1.1+.4),v=a(-M*1.1+.4);if(/UpperLeg$/.test(w)&&A<.8){let b=(.868-A)/.353,E=h(b,.55,.52);return f>v?[1,E*f]:[2,E*v]}if(/LowerLeg$/.test(w)){let b=(.515-A)/.415;return v>f*.9?[3,h(b,.3,.42)*v]:[4,h(b,.36,.4)*f]}if(/^hips$|UpperLeg$/.test(w))return M<0?[0,h(A,.865,.11)*v]:[5,h(A,.86,.09)*f*(D>.03?1:.3)];if(/UpperArm$/.test(w)){let b=(D-.109)/.22;return b<.32?[M>0?6:7,h(b,.1,.34)]:p>-.1&&M>-.3?[8,h(b,.62,.38)]:[9,h(b,.58,.42)]}return/Shoulder$/.test(w)?[M>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(w)?M<-.25?[10,h(A,1.12,.2)*v*(D<.11?1:.5)]:D>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:d,at:g,create:x,step:R,rest:y,where:_},e&&(Ml.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var gf=wn((iw,Rl)=>{(function(i){"use strict";let e=typeof Rl<"u"&&Rl.exports,t=e?Wr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:u,sub:g,norm:x,lerp:R,reach:y,arm:h}=t,_={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,A=78*n,T=.012,M=.105,p=.336,w=.268,D=.405,f=.575,v=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,le])=>Y/le),b=Y=>Y,E=(Y,le)=>15+18*Math.cos(s*(Y-.75))+(le?le.heel:0),I=(Y,le)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((J,se)=>J+le[se]),C=(Y,le,J)=>{let se=le*n,xe=[Math.sin(J)*Math.cos(se),-Math.sin(se),Math.cos(J)*Math.cos(se)],we=[0,-Math.cos(se),-Math.sin(se)];return[u(u(Y,xe,-.098),we,-(r.ank+T)),xe]},P=(Y,le)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-le[1],Y[2]-le[2]),2))/(2*r.thigh*r.shin),-1,1))/n,N={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},G=(Y,le)=>{let J=se=>[0,Math.cos(se*n),Math.sin(se*n)];Y.sp=J(le[0]),Y.ch=J(le[1]),Y.hd=J(le[2])},W=(()=>{let Y={pt:0,tw:0,pdrop:0};G(Y,N.lo);let le=t.hip(Y,1),J=.5,se=1,xe=De=>{let Le=180;for(let Re=0;Re<60;Re++)Le=Math.min(Le,P([0,De*Math.sin(A)+le[1],-De*Math.cos(A)+le[2]],C(I(Re/60,[0,0,0]),E(Re/60),0)[0]));return Le};for(let De=0;De<40;De++){let Le=(J+se)/2;xe(Le)>37?J=Le:se=Le}let we=[0,J*Math.sin(A),-J*Math.cos(A)],ge=Object.assign({},Y);return G(ge,N.aero),{pel:we,lo:u(we,t.shoulder(Y,1,[0,-.6,.8])),aero:u(we,t.shoulder(ge,1,[0,-.9,.3]))}})();function q(Y,le,J,se){let xe=(J+se)/(r.ua+r.fa),we=.422*xe,ge=-.3*xe,De=[.17,Y[1]+ge,Y[2]+Math.sqrt(we*we-ge*ge-.03*.03)],Le=u(le,[-.03,-J*Math.cos(20*n),J*Math.sin(20*n)]);return{hood:De,pad:Le,bar:u(Le,[-.03,.035,se*.98])}}let K=Object.assign({crank:S,seat:u(W.pel,[0,-.098,-.015]),foot:M,wheel:p,bb:w},q(W.lo,W.aero,r.ua,r.fa)),O=(Y,le,J,se,xe)=>{Y.G=Object.assign({},K,q(le,J,se,xe))},F=(Y,le)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},_,Y),up:0,hover:0,stop:1,on:0,G:K,size:le||1});function z(Y,le,J){let se=Math.max(0,le.v||0),xe=(Te,U,de)=>m(Y,Te,U,de*1.6,J);Y.v=se,Y.w+=se*J/p,Y.gt-=J;let we=Te=>se/(s*p*v[Te])*60,ge=78*Y.st.cad*(le.stand>.5?.82:1),De=96*Y.st.cad;Y.gt<=0&&(we(Y.g)>De&&Y.g<v.length-1?(Y.g++,Y.gt=.45):we(Y.g)<ge&&Y.g>0&&(Y.g--,Y.gt=.45));let Le=se<.35;xe("stop",Le?1:0,.22);let Re=le.coast||le.air||Le,ie=Re?0:we(Y.g)/60;if(Re){let Te=Le?0:.25,U=Le?1:.5,de=l((Te-Y.ph)/U)*U;Y.cad=Math.min(Y.cad+J*2,de<.004?0:Math.max(.12,Math.min(1.6,de*5))),Y.ph+=Math.min(de,Y.cad*J),de<.004&&(Y.cad=0)}else xe("cad",ie,.12),Y.ph+=Y.cad*J;xe("lean",a(le.lean||0,0,1),.3),xe("hover",le.air?1:0,.1),xe("up",a(Math.max(le.stand||0,le.air?.55:0),0,1),.22),xe("on",Re?0:1,.2)}let V=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),j=Y=>w/Y.size;function Q(Y){let le=V(Y),J=Math.cos(le),se=Math.sin(le),xe=j(Y);return we=>{let ge=we[0],De=we[1]+xe;return[ge*J+De*se,De*J-ge*se,we[2]]}}function Z(Y){let le=Y.G,J=c(Y.up),se=c(Y.lean)*(1-J),xe=c(Y.stop),we=c(Y.hover),ge={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},De=Y.ph,Le=Math.sin(s*De),Re=Y.on,ie=Y.st,Te=ze=>o(o(o(N.lo[ze],N.aero[ze],se),N.up[ze],J),[16,24,4][ze],xe)+(ze===2?ie.head:0)+(ze<2?6*we:0);G(ge,[Te(0)+J*Re*2*Math.cos(s*2*De),Te(1),Te(2)]),ge.pt=.035*Re*(1+J)*Math.cos(s*De),ge.tw=-.03*Re*(1+1.6*J)*Math.cos(s*De),ge.pdrop=.03*Re*Le*(1+J);let U=j(Y),de=u(W.pel,[0,U,0]),Fe=[0,U+W.pel[1]+.02+.022*Math.cos(s*2*(De-.14))*Re-.05*we,o(-.06,-.12,we)],Ne=[.03,.845,.03],Se=R(R(de,Fe,J),Ne,xe);Se[0]+=-.028*J*Re*Le,Y.pel=Se;let st=Q(Y),Ye=ze=>g(st(ze),Se);for(let[ze,H,L]of[["R",-1,0],["L",1,.5]]){let oe=l(De+L),Ce=H*.06,Me=o(E(oe,ie),14,1-Re)+7*J*Re+we*4,$=Ye(u(I(oe,[0,0,0]),[H*M,0,0])),[re,ne]=C($,Me,Ce);if(H>0&&xe>0){let[ye,_e]=C([.2-Se[0],T*0-Se[1],.1-Se[2]],2,.16);re=R(re,ye,xe),re[1]+=.1*Math.sin(Math.PI*xe),ne=x(R(ne,_e,xe))}let[ce,Ae]=y(t.hip(ge,H),re,r.thigh,r.shin,[H*(.05+ie.knee)+H*.03*J,.35,1]);ge["t"+ze]=ce,ge["s"+ze]=Ae,ge["d"+ze]=ne,ge["e"+ze]=ne,ge["p"+ze]=0,ge["y"+ze]=Ce;let Ie=R(le.hood,le.bar,se);Ie[1]+=.05*Math.sin(Math.PI*se),Y.hand=Ie;let X=Ye([H*Ie[0],Ie[1],Ie[2]]),me=R([H*.75,-1,-.3],[H*.35,-1,.1],se);[ge["a"+ze],ge["f"+ze]]=h(ge,H,X,me)}return ge.lo=-Se[1],ge}let k=(Y,le,J)=>t.frame({size:le.unit?1:Y.size,off:J,bank:le.bank,slope:le.slope,yaw:le.yaw,at:le.at}),he=(Y,le,J)=>t.place(le,k(Y,J,Y.pel||u(W.pel,[0,j(Y),0])));function ae(Y,le){let J=Y.G,se=Q(Y),xe=k(Y,le),we=Y.size,ge=(U,de,Fe)=>xe.pt(se([U,de,Fe])),De=p/we,Le=De-w/we,Re={size:we,radius:p,spin:Y.w},ie=J.hood[2]-.115,Te=J.hood[1]-.045;Re.bb=ge(0,0,0),Re.rear=ge(0,Le,-D),Re.front=ge(0,Le,Math.max(f,(p+.27)/we)),Re.seat=ge(0,J.seat[1],J.seat[2]),Re.nose=ge(0,J.seat[1]-.005,J.seat[2]+.16),Re.tail=ge(0,J.seat[1]+.012,J.seat[2]-.1),Re.tailL=ge(.068,J.seat[1]+.01,J.seat[2]-.085),Re.tailR=ge(-.068,J.seat[1]+.01,J.seat[2]-.085),Re.seatTop=ge(0,J.seat[1]*.8,J.seat[2]*.8),Re.headTop=ge(0,Te-.05,ie-.075),Re.headLow=ge(0,Te-.17,ie-.035),Re.stem=ge(0,Te,ie);for(let[U,de]of[["L",1],["R",-1]]){let Fe=Y.hand||J.hood;Re["wrist"+U]=ge(de*Fe[0],Fe[1],Fe[2]),Re["bar"+U]=ge(de*J.hood[0],Te,ie),Re["hood"+U]=ge(de*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),Re["lever"+U]=ge(de*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),Re["drop1"+U]=ge(de*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),Re["drop2"+U]=ge(de*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),Re["pad"+U]=ge(de*J.pad[0],J.pad[1]-.035,J.pad[2]),Re["aero"+U]=ge(de*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),Re["tip"+U]=ge(de*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Ne=Y.ph+(de>0?.5:0),Se=I(Ne,[0,0,0]);Re["arm"+U]=ge(de*.055,Se[1],Se[2]),Re["ped"+U]=ge(de*M,Se[1],Se[2]),Re["pedal"+U]=ge(de*(M+.045),Se[1],Se[2]),Re["bb"+U]=ge(de*.055,0,0)}return Re.dir=U=>xe.dir(((de,Fe,Ne)=>[U[0]*Fe+U[1]*Ne,U[1]*Fe-U[0]*Ne,U[2]])(0,Math.cos(V(Y)),Math.sin(V(Y)))),Re}i.TriBike={create:F,step:z,pose:Z,body:he,parts:ae,GEOM:K,tune:O,TRUNK:N,STYLE:_,GEAR:v,pitch:E,bend:P,tilt:V},e&&(Rl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var vf=wn((sw,Cl)=>{(function(i){"use strict";let e=typeof Cl<"u"&&Cl.exports,t=e?Wr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:u,norm:g,loop:x,arm:R,blend:y}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},_=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,F)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:F||1,st:Object.assign({},h,O)}),T=O=>{O.one||(O.one=1)};function M(O,F,z){let V=Math.max(0,F.v||0)/O.size,j=O.ph;m(O,"v",V,.6,z),m(O,"un",a(F.under||0,0,1),.6,z),m(O,"sp",O.v>.25||F.push>.05||O.one?1:0,.75,z),O.hit="",m(O,"push",F.push==null?a(O.v/1.3,0,1):a(F.push,0,1),.45,z),O.ph+=S(O.v)*O.st.rate*z,O.fp+=z*.55,Math.floor(O.ph)!==Math.floor(j)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(j+.5)&&(O.hit="right",O.n++);let Q=O.push>.08||O.one,Z=O.up;if((Q||l(O.up)>.22)&&(O.up+=z*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(Z)&&(O.one=0,Q||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-j)*3:z*o(1.1,2.1,O.push),O.un<.5){let k=O.ph*3-O.kp;O.kp+=(k-Math.round(k))*d(z,.4)}}let p=(r.ua+r.fa)/.475,w=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],D=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],f=[.785,1],v=.875,b=(O,F)=>O<F?O/F*.43:.43+(O-F)/(1-F)*.57,E=(O,F)=>O<.43?O/.43*F:F+(O-.43)/.57*(1-F),I=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function C(O,F,z,V,j,Q){for(let[Z,k,he]of[["L",1,0],["R",-1,.5]]){let ae=s*(F+he),Y=(Q||0)+z*Math.sin(ae),le=Math.pow(.5+.5*Math.cos(ae+.35),1.4),J=4+V*le,se=Y-J,xe=24+11*Math.cos(ae),we=j*.6,ge=(De,Le)=>[k*De+Math.sin(we)*Math.sin(Le*n),-Math.cos(Le*n),Math.cos(we)*Math.sin(Le*n)];O["t"+Z]=g(ge(-.045,Y)),O["s"+Z]=g(ge(-.03,se)),O["d"+Z]=g(ge(-.1,se+xe)),O["e"+Z]=g(ge(-.1,se+xe-6)),O["p"+Z]=0,O["y"+Z]=0}}let P=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function N(O,F){let z=O.st,V=P(),j=I(O),Q=E(v,j),Z=a((O.v-.7)/1.1,0,1),k=l(O.ph),he=0,ae=Math.floor(O.ph);if(z.breath)for(let[we,ge]of[[1,0],[-1,.5]]){let De=O.ph+ge,Le=Math.floor(De-Q+.5),Re=Le*2+(we<0?-1:0),ie=z.breath===2?we===z.side:(Re%z.breath+z.breath)%z.breath===0,Te=De-Le-Q+.085;ie&&(he+=we*(1-c((Math.abs(Te)-.055)/.135)))}O.br=Math.abs(he);let Y=(52+9*Math.abs(he))*z.roll,le=Math.cos(s*(k-Q));V.tw=Y*n*le,V.pt=25*n*z.roll*Math.cos(s*(k-Q-.03)),V.hy=he*88*n,V.br=O.br*.6;let J=F.sight||0,se=-12-z.head-48*J,xe=-4-10*J;V.sp=[0,1,0],V.ch=[0,Math.cos(xe*n),Math.sin(xe*n)],V.hd=g([he*.03,Math.cos(se*n*(1-.6*O.br)),Math.sin(se*n*(1-.6*O.br))]);for(let[we,ge,De]of[["L",1,0],["R",-1,.5]]){let Le=b(l(k+De),j),[Re,ie,Te,U,de,Fe]=x(w,Le),Ne=t.shoulder(V,ge,[0,o(-.9,.7,c((ie+.45)/.9)),0]),Se=Le>.4&&Le<.7?1-Math.abs(Le-.55)/.15:0;V["g"+we]=0,[V["a"+we],V["f"+we]]=R(V,ge,u(Ne,[ge*Re,ie,Te].map(st=>st*p)),[ge*U*o(1,z.elbow,Se),de,Fe])}return C(V,O.kp+.12,o(6,10,Z)*z.kick,o(17,30,Z)*z.kick,V.pt,11),V}function G(O){let F=P(),z=l(O.up),V=Math.sin(s*(z-.42))*o(2,5,O.push),j=-6-16*c((z-.45)/.2)*(1-c((z-.8)/.18));F.sp=[0,Math.cos(V*.6*n),Math.sin(V*.6*n)],F.ch=[0,Math.cos(-V*n),Math.sin(-V*n)],F.hd=[0,Math.cos(j*n),Math.sin(j*n)],F.pt=.05*Math.sin(s*O.kp);for(let[Q,Z]of[["L",1],["R",-1]]){let[k,he,ae,Y,le,J]=x(D,z),se=t.shoulder(F,Z,[0,o(-.9,.9,c((he+.45)/.9)),0]);F["g"+Q]=0,[F["a"+Q],F["f"+Q]]=R(F,Z,u(se,[Z*k,he,ae].map(xe=>xe*p)),[Z*Y,le,J])}return C(F,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),F}function W(O){let F=P(),z=O.fp,V=Math.sin(s*z*.4);F.sp=[0,Math.cos(5*n),Math.sin(5*n)],F.ch=[.02*V,Math.cos(3*n),Math.sin(3*n)],F.hd=[0,1,-.03],F.br=.3*V,F.tw=.05*V;for(let[j,Q,Z]of[["L",1,0],["R",-1,.08]]){let k=s*(z+Z),he=t.shoulder(F,Q,[0,-.5,0]);F["g"+j]=0,[F["a"+j],F["f"+j]]=R(F,Q,u(he,[Q*(.19+.11*Math.sin(k)),-.2+.035*Math.cos(k),.27-.06*Math.sin(k)]),[Q*.8,-.6,-.4])}for(let[j,Q,Z]of[["L",1,0],["R",-1,.5]]){let k=s*(z*.9+Z),he=34+17*Math.sin(k),ae=50+24*Math.cos(k-.3),Y=(le,J)=>g([Q*le,-Math.cos(J*n),Math.sin(J*n)]);F["t"+j]=Y(.14,he),F["s"+j]=Y(.02,he-ae),F["d"+j]=Y(.05,he-ae+42+10*Math.sin(k)),F["e"+j]=F["d"+j],F["p"+j]=0,F["y"+j]=0}return F}function q(O,F){F=F||{};let z=c(O.sp),V=c(O.un),j=null;if(z>0&&V<1&&(j=N(O,F)),z>0&&V>0){let Q=G(O);j=j?y(j,Q,V):Q}if(z<1){let Q=W(O);j=j?y(Q,j,z):Q}return j.lay=z,j}function K(O,F,z){let V=F.lay==null?1:F.lay,j=c(O.un),Q=o(82*n,o(6.5*n,0,j)+(z.pitch||0),V),Z=z.at||[0,0,0],k=z.unit?1:O.size,he=.008*Math.sin(s*2*O.ph)*V*(1-j),ae=(o(-.62,-_,V)+he)*k*(1-j)+.015*Math.sin(s*O.fp*.4)*(1-V);return t.place(F,t.frame({size:k,tip:Math.PI/2-Q,yaw:z.yaw,bank:z.bank,at:[Z[0],Z[1]+ae,Z[2]]}))}i.TriSwim={create:A,step:M,pose:q,body:K,pull:T,rate:S,glide:I,crawl:N,STYLE:h,DEEP:_,REC:f,warp:b,unwarp:E},e&&(Cl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Au=0,bc=1,Tu=2;var Cr=1,Eu=2,zs=3,Ii=0,Lt=1,It=2,Zi=0,Hs=1,Mc=2,wc=3,Sc=4,lo=5;var $i=100,Ru=101,Cu=102,Lu=103,Iu=104,co=200,ho=201,Pu=202,Du=203,Ac=204,Tc=205,uo=206,fo=207,Fu=208,Bu=209,Nu=210,Uu=211,ku=212,Ou=213,zu=214,Ia=0,Pa=1,Da=2,Is=3,Ps=4,Fa=5,Ds=6,Ba=7,Ec=0,Hu=1,Gu=2,Jn=0,Rc=1,Cc=2,Lc=3,Ic=4,Pc=5,Dc=6,Fc=7;var Bc=300,fi=301,Pi=302,Lr=303,Ir=304,Na=1e3,Yn=1001,Ua=1002,At=1003,po=1004;var Nc=1005;var en=1006,Vu=1007;var di=1008;var gn=1009,Uc=1010,kc=1011,Gs=1012,mo=1013,Un=1014,sn=1015,kn=1016,go=1017,vo=1018,es=1020,Oc=35902,zc=35899,Hc=1021,Gc=1022,vn=1023,Qn=1026,Kn=1027,Vc=1028,xo=1029,Di=1030,yo=1031;var _o=1033,Pr=33776,Dr=33777,Fr=33778,Br=33779,bo=35840,Mo=35841,wo=35842,So=35843,Ao=36196,To=37492,Eo=37496,Ro=37488,Co=37489,Nr=37490,Lo=37491,Io=37808,Po=37809,Do=37810,Fo=37811,Bo=37812,No=37813,Uo=37814,ko=37815,Oo=37816,zo=37817,Ho=37818,Go=37819,Vo=37820,Wo=37821,Xo=36492,Yo=36494,qo=36495,Qo=36283,jo=36284,Ur=36285,Jo=36286;var cr=2300,ka=2301,Ca=2302,mc=2303,gc=2400,vc=2401,xc=2402;var Wu=3200;var Wc=0,Xu=1,xn="",Zt="srgb",hr="srgb-linear",ur="linear",_t="srgb";var La=7680;var Yu=519,qu=512,Qu=513,ju=514,Xc=515,Ju=516,Ku=517,Yc=518,qc=519,Zu=35044,Qc=35048;var jc="300 es",Tn=2e3,fr=2001;function kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Od.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){let i=dr("canvas");return i.style.display="block",i}var tu={},Fs=null;function Jc(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function e0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=e0(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=e0(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){let e=i.join(" ");e in tu||(tu[e]=!0,nt(...i))}function t0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var n0={[Ia]:Ia,[Da]:Ds,[Ps]:Ps,[Is]:Fa,[Pa]:Pa,[Ds]:Da,[Ba]:Ba,[Fa]:Is},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yl=Math.PI/180,Oa=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Hd(i,e){return(i%e+e)%e}function ql(i,e,t){return(1-t)*i+t*e}function Ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nh=class nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var it=nh,En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],x=r[a+2],R=r[a+3];if(m!==R||c!==u||l!==g||d!==x){let y=c*u+l*g+d*x+m*R;y<0&&(u=-u,g=-g,x=-x,R=-R,y=-y);let h=1-o;if(y<.9995){let _=Math.acos(y),S=Math.sin(_);h=Math.sin(h*_)/S,o=Math.sin(o*_)/S,c=c*h+u*o,l=l*h+g*o,d=d*h+x*o,m=m*h+R*o}else{c=c*h+u*o,l=l*h+g*o,d=d*h+x*o,m=m*h+R*o;let _=1/Math.sqrt(c*c+l*l+d*d+m*m);c*=_,l*=_,d*=_,m*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],m=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+d*m+c*g-l*u,e[t+1]=c*x+d*u+l*m-o*g,e[t+2]=l*x+d*g+o*u-c*m,e[t+3]=d*x-o*m-c*u-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),m=o(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*d*m+l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m-u*g*x;break;case"YXZ":this._x=u*d*m+l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m+u*g*x;break;case"ZXY":this._x=u*d*m-l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m-u*g*x;break;case"ZYX":this._x=u*d*m-l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m+u*g*x;break;case"YZX":this._x=u*d*m+l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m-u*g*x;break;case"XZY":this._x=u*d*m-l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m+u*g*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],m=t[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(d-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+c*l+a*m-o*d,this.y=n+c*d+o*l-r*m,this.z=s+c*m+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var te=ih,Ql=new te,nu=new En,sh=class sh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],m=n[7],u=n[2],g=n[5],x=n[8],R=s[0],y=s[3],h=s[6],_=s[1],S=s[4],A=s[7],T=s[2],M=s[5],p=s[8];return r[0]=a*R+o*_+c*T,r[3]=a*y+o*S+c*M,r[6]=a*h+o*A+c*p,r[1]=l*R+d*_+m*T,r[4]=l*y+d*S+m*M,r[7]=l*h+d*A+m*p,r[2]=u*R+g*_+x*T,r[5]=u*y+g*S+x*M,r[8]=u*h+g*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=d*a-o*l,u=o*c-d*r,g=l*r-a*c,x=t*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/x;return e[0]=m*R,e[1]=(s*l-d*n)*R,e[2]=(o*n-s*a)*R,e[3]=u*R,e[4]=(d*t-s*c)*R,e[5]=(s*r-o*t)*R,e[6]=g*R,e[7]=(n*c-l*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var rt=sh,jl=new rt,iu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var dt=Wd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=dr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Yd=0,Kl=new te,Vt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=en,a=di,o=vn,c=gn,l=i.DEFAULT_ANISOTROPY,d=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=kr(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Bc;Vt.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],m=c[8],u=c[1],g=c[5],x=c[9],R=c[2],y=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(m-R)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+u)<.1&&Math.abs(m+R)<.1&&Math.abs(x+y)<.1&&Math.abs(l+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(g+1)/2,T=(h+1)/2,M=(d+u)/4,p=(m+R)/4,w=(x+y)/4;return S>A&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=p/n):A>T?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=M/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((y-x)*(y-x)+(m-R)*(m-R)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(y-x)/_,this.y=(m-R)/_,this.z=(u-d)/_,this.w=Math.acos((l+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var Xe=rh,Ha=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oo=class oo{constructor(e,t,n,s,r,a,o,c,l,d,m,u,g,x,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,m,u,g,x,R,y)}set(e,t,n,s,r,a,o,c,l,d,m,u,g,x,R,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=m,h[14]=u,h[3]=g,h[7]=x,h[11]=R,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*d,g=a*m,x=o*d,R=o*m;t[0]=c*d,t[4]=-c*m,t[8]=l,t[1]=g+x*l,t[5]=u-R*l,t[9]=-o*c,t[2]=R-u*l,t[6]=x+g*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,g=c*m,x=l*d,R=l*m;t[0]=u+R*o,t[4]=x*o-g,t[8]=a*l,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=g*o-x,t[6]=R+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,g=c*m,x=l*d,R=l*m;t[0]=u-R*o,t[4]=-a*m,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*d,t[9]=R-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,g=a*m,x=o*d,R=o*m;t[0]=c*d,t[4]=x*l-g,t[8]=u*l+R,t[1]=c*m,t[5]=R*l+u,t[9]=g*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,g=a*l,x=o*c,R=o*l;t[0]=c*d,t[4]=R-u*m,t[8]=x*m+g,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=g*m+x,t[10]=u-R*m}else if(e.order==="XZY"){let u=a*c,g=a*l,x=o*c,R=o*l;t[0]=c*d,t[4]=-m,t[8]=l*d,t[1]=u*m+R,t[5]=a*d,t[9]=g*m-x,t[2]=x*m-g,t[6]=o*d,t[10]=R*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Qd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),bi.crossVectors(n,un),bi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),bi.crossVectors(n,un)),bi.normalize(),sa.crossVectors(un,bi),s[0]=bi.x,s[4]=sa.x,s[8]=un.x,s[1]=bi.y,s[5]=sa.y,s[9]=un.y,s[2]=bi.z,s[6]=sa.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],m=n[5],u=n[9],g=n[13],x=n[2],R=n[6],y=n[10],h=n[14],_=n[3],S=n[7],A=n[11],T=n[15],M=s[0],p=s[4],w=s[8],D=s[12],f=s[1],v=s[5],b=s[9],E=s[13],I=s[2],C=s[6],P=s[10],N=s[14],G=s[3],W=s[7],q=s[11],K=s[15];return r[0]=a*M+o*f+c*I+l*G,r[4]=a*p+o*v+c*C+l*W,r[8]=a*w+o*b+c*P+l*q,r[12]=a*D+o*E+c*N+l*K,r[1]=d*M+m*f+u*I+g*G,r[5]=d*p+m*v+u*C+g*W,r[9]=d*w+m*b+u*P+g*q,r[13]=d*D+m*E+u*N+g*K,r[2]=x*M+R*f+y*I+h*G,r[6]=x*p+R*v+y*C+h*W,r[10]=x*w+R*b+y*P+h*q,r[14]=x*D+R*E+y*N+h*K,r[3]=_*M+S*f+A*I+T*G,r[7]=_*p+S*v+A*C+T*W,r[11]=_*w+S*b+A*P+T*q,r[15]=_*D+S*E+A*N+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],m=e[6],u=e[10],g=e[14],x=e[3],R=e[7],y=e[11],h=e[15],_=c*g-l*u,S=o*g-l*m,A=o*u-c*m,T=a*g-l*d,M=a*u-c*d,p=a*m-o*d;return t*(R*_-y*S+h*A)-n*(x*_-y*T+h*M)+s*(x*S-R*T+h*p)-r*(x*A-R*M+y*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=e[9],u=e[10],g=e[11],x=e[12],R=e[13],y=e[14],h=e[15],_=t*o-n*a,S=t*c-s*a,A=t*l-r*a,T=n*c-s*o,M=n*l-r*o,p=s*l-r*c,w=d*R-m*x,D=d*y-u*x,f=d*h-g*x,v=m*y-u*R,b=m*h-g*R,E=u*h-g*y,I=_*E-S*b+A*v+T*f-M*D+p*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return e[0]=(o*E-c*b+l*v)*C,e[1]=(s*b-n*E-r*v)*C,e[2]=(R*p-y*M+h*T)*C,e[3]=(u*M-m*p-g*T)*C,e[4]=(c*f-a*E-l*D)*C,e[5]=(t*E-s*f+r*D)*C,e[6]=(y*A-x*p-h*S)*C,e[7]=(d*p-u*A+g*S)*C,e[8]=(a*b-o*f+l*w)*C,e[9]=(n*f-t*b-r*w)*C,e[10]=(x*M-R*A+h*_)*C,e[11]=(m*A-d*M-g*_)*C,e[12]=(o*D-a*v-c*w)*C,e[13]=(t*v-n*D+s*w)*C,e[14]=(R*S-x*T-y*_)*C,e[15]=(d*T-m*S+u*_)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,m=o+o,u=r*l,g=r*d,x=r*m,R=a*d,y=a*m,h=o*m,_=c*l,S=c*d,A=c*m,T=n.x,M=n.y,p=n.z;return s[0]=(1-(R+h))*T,s[1]=(g+A)*T,s[2]=(x-S)*T,s[3]=0,s[4]=(g-A)*M,s[5]=(1-(u+h))*M,s[6]=(y+_)*M,s[7]=0,s[8]=(x+S)*p,s[9]=(y-_)*p,s[10]=(1-(u+R))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let l=1/a,d=1/o,m=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,d=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),x,R;if(c)x=r/(a-r),R=a*r/(a-r);else if(o===Tn)x=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===fr)x=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=R,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,d=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),x,R;if(c)x=1/(a-r),R=a/(a-r);else if(o===Tn)x=-2/(a-r),R=-(a+r)/(a-r);else if(o===fr)x=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=R,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};oo.prototype.isMatrix4=!0;var bt=oo,xs=new te,Pn=new bt,qd=new te(0,0,0),Qd=new te(1,1,1),bi=new te,sa=new te,un=new te,ru=new bt,au=new En,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],m=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jd=0,ou=new te,ys=new En,ri=new bt,ra=new te,rr=new te,Jd=new te,Kd=new En,lu=new te(1,0,0),cu=new te(0,1,0),hu=new te(0,0,1),uu={type:"added"},Zd={type:"removed"},_s={type:"childadded",child:null},Zl={type:"childremoved",child:null},$l=!0,ec=!0,pn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new te,t=new Ai,n=new En,s=new te(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new rt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(rr,ra,this.up):ri.lookAt(ra,rr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ri),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),_s.child=e,this.dispatchEvent(_s),_s.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),m=a(e.shapes),u=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=e}};pn.DEFAULT_UP=new te(0,1,0);var tn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let R of e.hand.values()){let y=t.getJointPose(R,n),h=this._getHandJoint(l,R);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let d=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=d.position.distanceTo(m.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Hd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tc(a,r,e+1/3),this.g=tc(a,r,e),this.b=tc(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=i0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return dt.workingToColorSpace(Qt.copy(this),e),Math.round(pt(Qt.r*255,0,255))*65536+Math.round(pt(Qt.g*255,0,255))*256+Math.round(pt(Qt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=d<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Zt){dt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Xi),Dn.s===0&&(Dn.h=Xi.h),Xi.s===0&&(Xi.h=Dn.h);let n=ql(Dn.h,Xi.h,t),s=ql(Dn.s,Xi.s,t),r=ql(Dn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new lt;lt.NAMES=i0;var gr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new te,ai=new te,nc=new te,oi=new te,bs=new te,Ms=new te,fu=new te,ic=new te,sc=new te,rc=new te,ac=new Xe,oc=new Xe,lc=new Xe,vr=class i{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ai.subVectors(n,t),nc.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ai),c=Fn.dot(nc),l=ai.dot(ai),d=ai.dot(nc),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(l*c-o*d)*u,x=(a*d-o*c)*u;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ai.subVectors(e,t),Fn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ms.subVectors(r,n),ic.subVectors(e,n);let c=bs.dot(ic),l=Ms.dot(ic);if(c<=0&&l<=0)return t.copy(n);sc.subVectors(e,s);let d=bs.dot(sc),m=Ms.dot(sc);if(d>=0&&m<=d)return t.copy(s);let u=c*m-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(bs,a);rc.subVectors(e,r);let g=bs.dot(rc),x=Ms.dot(rc);if(x>=0&&g<=x)return t.copy(r);let R=g*l-c*x;if(R<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Ms,o);let y=d*x-g*m;if(y<=0&&m-d>=0&&g-x>=0)return fu.subVectors(r,s),o=(m-d)/(m-d+(g-x)),t.copy(s).addScaledVector(fu,o);let h=1/(y+R+u);return a=R*h,o=u*h,t.copy(n).addScaledVector(bs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ar),oa.subVectors(this.max,ar),ws.subVectors(e.a,ar),Ss.subVectors(e.b,ar),As.subVectors(e.c,ar),!cc(ep,ws,Ss,As,oa)))return!1;Mi.subVectors(Ss,ws),wi.subVectors(As,Ss),Yi.subVectors(ws,As);let t=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Yi.z,Yi.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Yi.z,0,-Yi.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Yi.y,Yi.x,0];return cc(t,ws,Ss,As,oa)?(la.crossVectors(Mi,wi),t=[la.x,la.y,la.z],cc(t,ws,Ss,As,oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new te,new te,new te,new te,new te,new te,new te,new te],Bn=new te,aa=new Ti,ws=new te,Ss=new te,As=new te,Mi=new te,wi=new te,Yi=new te,ar=new te,oa=new te,la=new te,qi=new te,ep=[1,0,0,0,1,0,0,0,1];function cc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),d=n.dot(qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Bt=new te,ca=new it,tp=0,Et=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vd(e,this.array)}};var xr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nn=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},np=new Ti,or=new te,hc=new te,Us=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):np.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(hc)),this.expandByPoint(or.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ip=0,An=new bt,uc=new pn,Ts=new te,fn=new Ti,lr=new Ti,Wn=new te,ha=new te,ua=new te,Wt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?yr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,fn.min),ua.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(fn.min,lr.min),ua.addVectors(fn.max,lr.max),fn.expandByPoint(ha),fn.expandByPoint(ua)):(fn.expandByPoint(lr.min),fn.expandByPoint(lr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Wn.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),Wn.add(Ts)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new te,c[D]=new te;let d=new te,m=new te,u=new te,g=new it,x=new it,R=new it,y=new te,h=new te;function _(D,f,v){l[D]=l[f]=l[v]=1,d.fromBufferAttribute(n,D),m.fromBufferAttribute(n,f),u.fromBufferAttribute(n,v),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,f),R.fromBufferAttribute(r,v),m.sub(d),u.sub(d),x.sub(g),R.sub(g);let b=1/(x.x*R.y-R.x*x.y);isFinite(b)&&(y.copy(m).multiplyScalar(R.y).addScaledVector(u,-x.y).multiplyScalar(b),h.copy(u).multiplyScalar(x.x).addScaledVector(m,-R.x).multiplyScalar(b),o[D].add(y),o[f].add(y),o[v].add(y),c[D].add(h),c[f].add(h),c[v].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,f=S.length;D<f;++D){let v=S[D],b=v.start,E=v.count;for(let I=b,C=Math.min(e.count,b+E);I<C;I+=3)_(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let A=new te,T=new te,M=new te,p=new te;function w(D){M.fromBufferAttribute(s,D),p.copy(M);let f=o[D];A.copy(f),A.sub(M.multiplyScalar(M.dot(f))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),T.crossVectors(p,f);let b=T.dot(c[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,b)}for(let D=0,f=n.count;D<f;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new te,r=new te,a=new te,o=new te,c=new te,l=new te,d=new te,m=new te;if(e)for(let u=0,g=e.count;u<g;u+=3){let x=e.getX(u+0),R=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,y),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,R),l.fromBufferAttribute(n,y),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(R,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,m=o.normalized,u=new l.constructor(c.length*d),g=0,x=0;for(let R=0,y=c.length;R<y;R++){o.isInterleavedBufferAttribute?g=c[R]*o.data.stride+o.offset:g=c[R]*d;for(let h=0;h<d;h++)u[x++]=l[g++]}return new Et(u,d,m)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,m=l.length;d<m;d++){let u=l[d],g=e(u,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let m=0,u=l.length;m<u;m++){let g=l[m];d.push(g.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],m=r[l];for(let u=0,g=m.length;u<g;u++)d.push(m[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new te,sp=new te,rp=new rt,Nn=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fc.subVectors(n,t).cross(sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ap=0,Ji=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Hs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Tc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new te,dc=new te,fa=new te,da=new te,Va=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dc.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(dc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),c=-da.dot(fa),l=da.lengthSq(),d=Math.abs(1-a*a),m,u,g,x;if(d>0)if(m=a*c-o,u=a*o-c,x=r*d,m>=0)if(u>=-x)if(u<=x){let R=1/d;m*=R,u*=R,g=m*(m+a*u+2*o)+u*(a*m+u+2*c)+l}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l):u<=x?(m=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(dc).addScaledVector(fa,u),g}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,c=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,c=(e.min.z-u.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,m=e.x-a.x,u=e.y-a.y,g=e.z-a.z,x=t.x-a.x,R=t.y-a.y,y=t.z-a.z,h=n.x-a.x,_=n.y-a.y,S=n.z-a.z,A=Math.abs(c),T=Math.abs(l),M=Math.abs(d),p,w,D,f,v,b,E,I,C,P,N,G;if(A>=T&&A>=M?(D=c,b=m,C=x,G=h,c>=0?(p=l,w=d,f=u,v=g,E=R,I=y,P=_,N=S):(p=d,w=l,f=g,v=u,E=y,I=R,P=S,N=_)):T>=M?(D=l,b=u,C=R,G=_,l>=0?(p=d,w=c,f=g,v=m,E=y,I=x,P=S,N=h):(p=c,w=d,f=m,v=g,E=x,I=y,P=h,N=S)):(D=d,b=g,C=y,G=S,d>=0?(p=c,w=l,f=m,v=u,E=x,I=R,P=h,N=_):(p=l,w=c,f=u,v=m,E=R,I=x,P=_,N=h)),D===0)return null;let W=p/D,q=w/D,K=1/D,O=f-W*b,F=v-q*b,z=E-W*C,V=I-q*C,j=P-W*G,Q=N-q*G,Z=j*V-Q*z,k=O*Q-F*j,he=z*F-V*O;if(s){if(Z<0||k<0||he<0)return null}else if((Z<0||k<0||he<0)&&(Z>0||k>0||he>0))return null;let ae=Z+k+he;if(ae===0)return null;let Y=K*(Z*b+k*C+he*G);return(ae>0?Y<0:Y>0)?null:this.at(Y/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new bt,Qi=new Va,pa=new Us,pu=new te,ma=new te,ga=new te,va=new te,mu=new te,gu=new te,vu=new te,xa=new it,ya=new it,_a=new it,pc=new Xe,ba=new Xe,xu=new te,Ma=new te,Rt=class extends pn{constructor(e=new Wt,t=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ba.setScalar(0);for(let l=0,d=a.length;l<d;l++){let m=c[l];m!==0&&(pc.fromBufferAttribute(a[l],t),o?ba.addScaledVector(pc,m):ba.addScaledVector(pc.sub(n),m))}n.add(ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(pa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(pa,pu)===null||Qi.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(du.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(du),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,R=u.length;x<R;x++){let y=u[x],h=a[y.materialIndex],_=Math.max(y.start,g.start),S=Math.min(o.count,Math.min(y.start+y.count,g.start+g.count));for(let A=_,T=S;A<T;A+=3){let M=o.getX(A),p=o.getX(A+1),w=o.getX(A+2);s=wa(this,h,e,n,l,d,m,M,p,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),R=Math.min(o.count,g.start+g.count);for(let y=x,h=R;y<h;y+=3){let _=o.getX(y),S=o.getX(y+1),A=o.getX(y+2);s=wa(this,a,e,n,l,d,m,_,S,A),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,R=u.length;x<R;x++){let y=u[x],h=a[y.materialIndex],_=Math.max(y.start,g.start),S=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let A=_,T=S;A<T;A+=3){let M=A,p=A+1,w=A+2;s=wa(this,h,e,n,l,d,m,M,p,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),R=Math.min(c.count,g.start+g.count);for(let y=x,h=R;y<h;y+=3){let _=y,S=y+1,A=y+2;s=wa(this,a,e,n,l,d,m,_,S,A),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function op(i,e,t,n,s,r,a,o){let c;if(e.side===Lt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ii,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:i}}function wa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ma),i.getVertexAttribute("position",c,ga),i.getVertexAttribute("position",l,va);let d=op(i,e,t,n,ma,ga,va,xu);if(d){let m=new te;vr.getBarycoord(xu,ma,ga,va,m),s&&(i.getVertexAttribute("uv",o,xa),i.getVertexAttribute("uv",c,ya),i.getVertexAttribute("uv",l,_a),d.uv=new it().addScaledVector(xa,m.x).addScaledVector(ya,m.y).addScaledVector(_a,m.z)),r&&(i.getVertexAttribute("uv1",o,xa),i.getVertexAttribute("uv1",c,ya),i.getVertexAttribute("uv1",l,_a),d.uv1=new it().addScaledVector(xa,m.x).addScaledVector(ya,m.y).addScaledVector(_a,m.z)),a&&(i.getVertexAttribute("normal",o,mu),i.getVertexAttribute("normal",c,gu),i.getVertexAttribute("normal",l,vu),d.normal=new te().addScaledVector(mu,m.x).addScaledVector(gu,m.y).addScaledVector(vu,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new te,materialIndex:0};vr.getNormal(ma,ga,va,u.normal),d.face=u,d.barycoord=m}return d}var Ei=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=At,d=At,m,u){super(null,a,o,c,l,d,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ji=new Us,lp=new it(.5,.5),Sa=new te,Ki=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],m=r[5],u=r[6],g=r[7],x=r[8],R=r[9],y=r[10],h=r[11],_=r[12],S=r[13],A=r[14],T=r[15];if(s[0].setComponents(l-a,g-d,h-x,T-_).normalize(),s[1].setComponents(l+a,g+d,h+x,T+_).normalize(),s[2].setComponents(l+o,g+m,h+R,T+S).normalize(),s[3].setComponents(l-o,g-m,h-R,T-S).normalize(),n)s[4].setComponents(c,u,y,A).normalize(),s[5].setComponents(l-c,g-u,h-y,T-A).normalize();else if(s[4].setComponents(l-c,g-u,h-y,T-A).normalize(),t===Tn)s[5].setComponents(l+c,g+u,h+y,T+A).normalize();else if(t===fr)s[5].setComponents(c,u,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=lp.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new bt,Xa=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var br=class extends Vt{constructor(e=[],t=fi,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mr=class extends Vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Vt{constructor(e,t,n=Un,s,r,a,o=At,c=At,l,d=Qn,m=1){if(d!==Qn&&d!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends ui{constructor(e,t=Un,n=fi,s,r,a=At,o=At,c,l=Qn){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ks=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(d,3)),this.setAttribute("uv",new nn(m,2));function x(R,y,h,_,S,A,T,M,p,w,D){let f=A/p,v=T/w,b=A/2,E=T/2,I=M/2,C=p+1,P=w+1,N=0,G=0,W=new te;for(let q=0;q<P;q++){let K=q*v-E;for(let O=0;O<C;O++){let F=O*f-b;W[R]=F*_,W[y]=K*S,W[h]=I,l.push(W.x,W.y,W.z),W[R]=0,W[y]=0,W[h]=M>0?1:-1,d.push(W.x,W.y,W.z),m.push(O/p),m.push(1-q/w),N+=1}}for(let q=0;q<w;q++)for(let K=0;K<p;K++){let O=u+K+C*q,F=u+K+C*(q+1),z=u+(K+1)+C*(q+1),V=u+(K+1)+C*q;c.push(O,F,V),c.push(F,z,V),G+=6}o.addGroup(g,G,D),g+=G,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,m=e/o,u=t/c,g=[],x=[],R=[],y=[];for(let h=0;h<d;h++){let _=h*u-a;for(let S=0;S<l;S++){let A=S*m-r;x.push(A,-_,0),R.push(0,0,1),y.push(S/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<o;_++){let S=_+l*h,A=_+l*(h+1),T=_+1+l*(h+1),M=_+1+l*h;g.push(S,A,M),g.push(A,T,M)}this.setIndex(g),this.setAttribute("position",new nn(x,3)),this.setAttribute("normal",new nn(R,3)),this.setAttribute("uv",new nn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_u(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var s0={clone:ts,merge:jt},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new te().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:r=e,o=2*t-n;break;case xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vc:a=e,c=2*n-t;break;case xc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),R=x*x,y=R*x,h=-u*y+2*u*R-u*x,_=(1+u)*y+(-1.5-2*u)*R+(-.5+u)*x+1,S=(-1-g)*y+(1.5+g)*R+.5*x,A=g*y-g*R;for(let T=0;T!==o;++T)r[T]=h*a[d+T]+_*a[l+T]+S*a[c+T]+A*a[m+T];return r}},Ja=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),m=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*m+a[c+u]*d;return r}},Ka=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-t)/(s-t),R=1-x;for(let y=0;y!==o;++y)r[y]=a[l+y]*R+a[c+y]*x;return r}let u=o*2,g=e-1;for(let x=0;x!==o;++x){let R=a[l+x],y=a[c+x],h=g*u+x*2,_=m[h],S=m[h+1],A=e*u+x*2,T=d[A],M=d[A+1],p=dp(n,t,_,T,s);r[x]=r0(p,R,S,M,y)}return r}};function r0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=r0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(Mu(this.settings.inTangents,e),Mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&zd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let R=t[m+x];if(R!==t[u+x]||R!==t[g+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[m+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ka;var Ci=class extends mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=cr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var eo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="number";var to=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)En.slerpFlat(r,0,a,l-o,a,l,c);return r}},Tr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=cr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return l.push(d,m),this},this.removeHandler=function(d){let m=l.indexOf(d);return m!==-1&&l.splice(m,2),this},this.getHandler=function(d){for(let m=0,u=l.length;m<u;m+=2){let g=l[m],x=l[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},a0=new io,so=class{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new te,Ea=new En,Xn=new te,Er=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ea,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ta,Ea,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Si=new te,wu=new it,Su=new it,$t=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Su),t.subVectors(Su,wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ro=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rr=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Cs=1,Os=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new $t(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let c=new $t(Rs,Cs,e,t);c.layers=this.layers,this.add(c);let l=new $t(Rs,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,u,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ao=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",pp=new RegExp("["+$c+"]","g"),eh="[^"+$c+"]",mp="[^"+$c.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",eh),vp=/(WCOD+)?/.source.replace("WCOD",mp),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),_p=new RegExp("^"+gp+vp+xp+yp+"$"),bp=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=_p.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(t.objectIndex)||Ra.includes(s)||Ra.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=yc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var ah=class ah{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ah.prototype.isMatrix2=!0;var _c=ah;function th(i,e,t,n){let s=Mp(n);switch(t){case Hc:return i*e;case Vc:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case Gc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case _o:return i*e*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case So:return Math.max(i,16)*Math.max(e,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case To:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Nr:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ur:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(i){switch(i){case gn:case Uc:return{byteLength:1,components:1};case Gs:case kc:case kn:return{byteLength:2,components:1};case go:case vo:return{byteLength:2,components:4};case Un:case mo:case sn:return{byteLength:4,components:1};case Oc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function R0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ap(i){let e=new WeakMap;function t(c,l){let d=c.array,m=c.usage,u=d.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,d,m),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,d){let m=l.array,u=l.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let R=u[g],y=u[x];y.start<=R.start+R.count+1?R.count=Math.max(R.count,y.start+y.count-R.start):(++g,u[g]=y)}u.length=g+1;for(let x=0,R=u.length;x<R;x++){let y=u[x];i.bufferSubData(d,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vm=`#ifdef USE_ANISOTROPY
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
}`,Sm=`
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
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
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Rp,alphamap_pars_fragment:Cp,alphatest_fragment:Lp,alphatest_pars_fragment:Ip,aomap_fragment:Pp,aomap_pars_fragment:Dp,batching_pars_vertex:Fp,batching_vertex:Bp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:kp,iridescence_fragment:Op,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:qp,color_vertex:Qp,common:jp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Zp,emissivemap_fragment:$p,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:xm,lights_toon_pars_fragment:ym,lights_phong_fragment:_m,lights_phong_pars_fragment:bm,lights_physical_fragment:Mm,lights_physical_pars_fragment:wm,lights_fragment_begin:Sm,lights_fragment_maps:Am,lights_fragment_end:Tm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Im,map_fragment:Pm,map_pars_fragment:Dm,map_particle_fragment:Fm,map_particle_pars_fragment:Bm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:km,morphcolor_vertex:Om,morphnormal_vertex:zm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Gm,normal_fragment_begin:Vm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:rg,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:vg,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:bg,uv_pars_vertex:Mg,uv_vertex:wg,worldpos_vertex:Sg,background_vert:Ag,background_frag:Tg,backgroundCube_vert:Eg,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Lg,depth_vert:Ig,depth_frag:Pg,distance_vert:Dg,distance_frag:Fg,equirect_vert:Bg,equirect_frag:Ng,linedashed_vert:Ug,linedashed_frag:kg,meshbasic_vert:Og,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:qg,meshphong_frag:Qg,meshphysical_vert:jg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Zg,points_vert:$g,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},Hr=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Zi});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=en),new Os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},el=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Rt(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fi||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,e,t){return new Hr(i,{minFilter:di,generateMipmaps:e,type:kn,colorSpace:hr,depthBuffer:t})}function Ws(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Lt,blending:Zi,depthTest:!1,depthWrite:!1})}function o0(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l0(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,c0=256,a1=512,ch=class{constructor(e){this._cubeMapGenerator=new el(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ko(6/r),16),r1),o=Math.min(2*a,c0),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=en);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o1());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fi||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ko(s),c0),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o1(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},$n={basic:{uniforms:jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:jt([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:jt([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new lt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:jt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:jt([Ve.points,Ve.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:jt([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:jt([Ve.common,Ve.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:jt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:jt([Ve.sprite,Ve.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:jt([Ve.common,Ve.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:jt([Ve.lights,Ve.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};$n.physical={uniforms:jt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zo={r:0,b:0,g:0},l1=new bt,C0=new rt;C0.set(-1,0,0,0,1,0,0,0,1);function c1(i,e,t,n,s,r){let a=new lt(0),o=s===!0?0:1,c,l,d=null,m=0,u=null,g=new WeakMap,x=null;function R(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===fi||p===Pi||p===Lr||p===Ir)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=y(T):M=e.get(M)}return M}function y(T){let M=T.background,p=g.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(T,p));let w=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==w){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new ch(i)),p.renderTarget=x.fromTexture(M,w,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function h(T){let M=!1,p=R(T);p===null?S(a,o):p&&p.isColor&&(S(p,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,M){let p=R(M);p&&p.isCubeTexture?(l===void 0&&(l=new Rt(new ks(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:ts($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,D,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(C0),l.material.toneMapped=dt.getTransfer(p.colorSpace)!==_t,(d!==p||m!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,m=p.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Rt(new Ar(2,2),new Ct({name:"BackgroundMaterial",uniforms:ts($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||m!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,m=p.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,M){T.getRGB(Zo,Zc(i)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,M,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:h,addToRenderList:_,dispose:A}}function h1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,b,E,I,C){let P=!1,N=m(v,I,E,b);r!==N&&(r=N,l(r.object)),P=g(v,I,E,C),P&&x(v,I,E,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,A(v,b,E,I),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function m(v,b,E,I){let C=I.wireframe===!0,P=n[b.id];P===void 0&&(P={},n[b.id]=P);let N=v.isInstancedMesh===!0?v.id:0,G=P[N];G===void 0&&(G={},P[N]=G);let W=G[E.id];W===void 0&&(W={},G[E.id]=W);let q=W[C];return q===void 0&&(q=u(c()),W[C]=q),q}function u(v){let b=[],E=[],I=[];for(let C=0;C<t;C++)b[C]=0,E[C]=0,I[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:E,attributeDivisors:I,object:v,attributes:{},index:null}}function g(v,b,E,I){let C=r.attributes,P=b.attributes,N=0,G=E.getAttributes();for(let W in G)if(G[W].location>=0){let K=C[W],O=P[W];if(O===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),K===void 0||K.attribute!==O||O&&K.data!==O.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function x(v,b,E,I){let C={},P=b.attributes,N=0,G=E.getAttributes();for(let W in G)if(G[W].location>=0){let K=P[W];K===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let O={};O.attribute=K,K&&K.data&&(O.data=K.data),C[W]=O,N++}r.attributes=C,r.attributesNum=N,r.index=I}function R(){let v=r.newAttributes;for(let b=0,E=v.length;b<E;b++)v[b]=0}function y(v){h(v,0)}function h(v,b){let E=r.newAttributes,I=r.enabledAttributes,C=r.attributeDivisors;E[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),C[v]!==b&&(i.vertexAttribDivisor(v,b),C[v]=b)}function _(){let v=r.newAttributes,b=r.enabledAttributes;for(let E=0,I=b.length;E<I;E++)b[E]!==v[E]&&(i.disableVertexAttribArray(E),b[E]=0)}function S(v,b,E,I,C,P,N){N===!0?i.vertexAttribIPointer(v,b,E,C,P):i.vertexAttribPointer(v,b,E,I,C,P)}function A(v,b,E,I){R();let C=I.attributes,P=E.getAttributes(),N=b.defaultAttributeValues;for(let G in P){let W=P[G];if(W.location>=0){let q=C[G];if(q===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),q!==void 0){let K=q.normalized,O=q.itemSize,F=e.get(q);if(F===void 0)continue;let z=F.buffer,V=F.type,j=F.bytesPerElement,Q=V===i.INT||V===i.UNSIGNED_INT||q.gpuType===mo;if(q.isInterleavedBufferAttribute){let Z=q.data,k=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,he=q.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)h(W.location+ae,Z.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<W.locationSize;ae++)y(W.location+ae);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ae=0;ae<W.locationSize;ae++)S(W.location+ae,O/W.locationSize,V,K,k*j,(he+O/W.locationSize*ae)*j,Q)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)h(W.location+Z,q.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<W.locationSize;Z++)y(W.location+Z);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Z=0;Z<W.locationSize;Z++)S(W.location+Z,O/W.locationSize,V,K,O*j,O/W.locationSize*Z*j,Q)}}else if(N!==void 0){let K=N[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}_()}function T(){D();for(let v in n){let b=n[v];for(let E in b){let I=b[E];for(let C in I){let P=I[C];for(let N in P)d(P[N].object),delete P[N];delete I[C]}}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let E in b){let I=b[E];for(let C in I){let P=I[C];for(let N in P)d(P[N].object),delete P[N];delete I[C]}}delete n[v.id]}function p(v){for(let b in n){let E=n[b];for(let I in E){let C=E[I];if(C[v.id]===void 0)continue;let P=C[v.id];for(let N in P)d(P[N].object),delete P[N];delete C[v.id]}}}function w(v){for(let b in n){let E=n[b],I=v.isInstancedMesh===!0?v.id:0,C=E[I];if(C!==void 0){for(let P in C){let N=C[P];for(let G in N)d(N[G].object),delete N[G];delete C[P]}delete E[I],Object.keys(E).length===0&&delete n[b]}}}function D(){f(),a=!0,r!==s&&(r=s,l(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:f,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:R,enableAttribute:y,disableUnusedAttributes:_}}function u1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let g=0;g<d;g++)u+=l[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==vn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==gn&&p!==sn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(nt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:R,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:A,maxSamples:T,samples:M}}function d1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=d(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,R=m.clipIntersection,y=m.clipShadows,h=i.get(m);if(!s||x===null||x.length===0||r&&!y)r?d(null):l();else{let _=r?0:n,S=_*4,A=h.clippingState||null;c.value=A,A=d(x,u,S,g);for(let T=0;T!==S;++T)A[T]=t[T];h.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,u,g,x){let R=m!==null?m.length:0,y=null;if(R!==0){if(y=c.value,x!==!0||y===null){let h=g+R*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<h)&&(y=new Float32Array(h));for(let S=0,A=g;S!==R;++S,A+=4)a.copy(m[S]).applyMatrix4(_,o),a.normal.toArray(y,A),y[A+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}var h0=256,p1=3,m1=20,L0=256,I0=16,g1=3,v1=new te,x1=new lt,nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=v1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,R=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,R===null&&(e.background=c.getClearColor(x1));let y=new Os(n,s,d);return y.position.copy(o),y.update(c,e),c.autoClear=m,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=x,e.background=R,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(h0,Ko(e))}_fromTexture(e,t){e.mapping===fi||e.mapping===Pi?this._setSize(e.image.length===0?h0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tl(e,!1,!1),n=Math.log2(e)-p1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y1(),this._integrationMaterial=_1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/I0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(L0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function y1(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${L0}u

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
	`)}function _1(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I0}},`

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
	`)}function b1(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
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
	`)}function M1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Lr||g===Ir)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let R=new Hr(x.height);return R.fromEquirectangularTexture(i,u),e.set(u,R),u.addEventListener("dispose",l),o(R.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===Lr||g===Ir,R=g===fi||g===Pi;if(x||R){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new nl(i)),y=x?n.fromEquirectangular(u,y):n.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let _=u.image;return x&&_&&_.height>0||R&&_&&c(_)?(n===null&&(n=new nl(i)),y=x?n.fromEquirectangular(u):n.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",d),y.texture):null}}}return u}function o(u,g){return g===Lr?u.mapping=fi:g===Ir&&(u.mapping=Pi),u}function c(u){let g=0,x=6;for(let R=0;R<x;R++)u[R]!==void 0&&g++;return g===x}function l(u){let g=u.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(u){let g=u.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function w1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function S1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let R=r.get(x);R&&(e.remove(R),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),t.memory.geometries++),R}function d(x){let R=x.attributes;for(let y in R)e.update(R[y],i.ARRAY_BUFFER)}function m(x){let R=x.index,y=x.attributes.position,h=0;if(y===void 0)return;let _=R!==null?R.count:y.count-1,S=y.count>=65535?yr:xr,A=new S(Math.ceil(_/3)*6,1),T=A.array;if(R!==null){let p=R.array;h=R.version;for(let w=0,D=0;w<_;w+=3){let f=p[w+0],v=p[w+1],b=p[w+2];T[D++]=f,T[D++]=v,T[D++]=v,T[D++]=b,T[D++]=b,T[D++]=f}}else{h=y.version;for(let p=0,w=0;p<_;p+=3){let D=p+0,f=p+1,v=p+2;T[w++]=D,T[w++]=f,T[w++]=f,T[w++]=v,T[w++]=v,T[w++]=D}}A.version=h;let M=r.get(x);M&&e.remove(M),r.set(x,A)}function u(x){let R=r.get(x);if(R){let y=x.index;y!==null&&R.version<y.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let R=s[x].deref();R!==void 0&&c(R)}}return{get:l,update:d,getWireframeAttribute:u,dispose:g}}function A1(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function l(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),t.update(u,n,g))}function d(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let R=0;for(let y=0;y<g;y++)R+=u[y];t.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function T1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E1(i,e,t){let n=new WeakMap,s=new Xe;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==m){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;g===!0&&(S=1),x===!0&&(S=2),R===!0&&(S=3);let A=o.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let M=new Float32Array(A*T*4*m),p=new pr(M,A,T,m);p.type=sn,p.needsUpdate=!0;let w=S*4;for(let f=0;f<m;f++){let v=y[f],b=h[f],E=_[f],I=A*T*4*f;for(let C=0;C<v.count;C++){let P=C*w;g===!0&&(s.fromBufferAttribute(v,C),M[I+P+0]=s.x,M[I+P+1]=s.y,M[I+P+2]=s.z,M[I+P+3]=0),x===!0&&(s.fromBufferAttribute(b,C),M[I+P+4]=s.x,M[I+P+5]=s.y,M[I+P+6]=s.z,M[I+P+7]=0),R===!0&&(s.fromBufferAttribute(E,C),M[I+P+8]=s.x,M[I+P+9]=s.y,M[I+P+10]=s.z,M[I+P+11]=E.itemSize===4?s.w:1)}}u={count:m,texture:p,size:new it(A,T)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let R=0;R<l.length;R++)g+=l[R];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function R1(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,m=l.geometry,u=e.get(l,m);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var C1={[Rc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function L1(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Wt;d.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new nn([0,2,0,0,2,0],2));let m=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(d,m),g=new ro(-1,1,1,-1,0,1),x=null,R=null,y=!1,h,_=null,S=[],A=!1,T=performance.now();this.setSize=function(M,p){a.setSize(M,p),o!==null&&o.setSize(M,p),c!==null&&c.setSize(M,p);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){S=M,A=S.length>0&&S[0].isRenderPass===!0;let p=a.width,w=a.height;S.length>0&&o===null&&(o=new dn(p,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(p,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(f=>f.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new ui(p,w),r===!0&&(l.format=Kn,l.type=es)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let f=0;f<S.length;f++){let v=S[f];v.setSize&&v.setSize(p,w),D&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(l)}},this.begin=function(M,p){if(y||M.toneMapping===Jn&&S.length===0)return!1;if(_=p,p!==null){let w=p.width,D=p.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return A===!1&&M.setRenderTarget(a),h=M.toneMapping,M.toneMapping=Jn,!0},this.hasRenderPass=function(){return A},this.end=function(M){M.toneMapping=h,y=!0;let p=performance.now(),w=(p-T)/1e3;T=p;let D=a,f=o;for(let v=0;v<S.length;v++){let b=S[v];b.enabled!==!1&&(b.render(M,f,D,w),b.needsSwap!==!1&&(D=f,f=f===o?c:o))}if(x!==M.outputColorSpace||R!==M.toneMapping){x=M.outputColorSpace,R=M.toneMapping,m.defines={},dt.getTransfer(x)===_t&&(m.defines.SRGB_TRANSFER="");let v=C1[R];v&&(m.defines[v]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(_),M.render(u,g),_=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}var P0=new Vt,D0=new ui(1,1),F0=new wr(1),B0=new pr,N0=new Ga,U0=new br,u0=[],f0=[],d0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=u0[s];if(r===void 0&&(r=new Float32Array(s),u0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=f0[e];t===void 0&&(t=new Int32Array(e),f0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;m0.set(n),i.uniformMatrix2fv(this.addr,!1,m0),zt(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;p0.set(n),i.uniformMatrix3fv(this.addr,!1,p0),zt(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;d0.set(n),i.uniformMatrix4fv(this.addr,!1,d0),zt(t,n)}}function k1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function G1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=qc,i.needsUpdate=!0),i}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(D0):r=P0,t.setTexture2D(e||r,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||N0,s)}function Q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(F0):r=U0,t.setTextureCube(e||r,s)}function j1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||B0,s)}function J1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return D1;case 35666:return F1;case 35674:return B1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return k1;case 35667:case 35671:return O1;case 35668:case 35672:return z1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return V1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}function K1(i,e){i.uniform1fv(this.addr,e)}function Z1(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function ev(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function tv(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nv(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iv(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sv(i,e){i.uniform1iv(this.addr,e)}function rv(i,e){i.uniform2iv(this.addr,e)}function av(i,e){i.uniform3iv(this.addr,e)}function ov(i,e){i.uniform4iv(this.addr,e)}function lv(i,e){i.uniform1uiv(this.addr,e)}function cv(i,e){i.uniform2uiv(this.addr,e)}function hv(i,e){i.uniform3uiv(this.addr,e)}function uv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(D0):a=P0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||N0,r[a])}function pv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(F0):a=U0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||B0,r[a])}function gv(i){switch(i){case 5126:return K1;case 35664:return Z1;case 35665:return $1;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J1(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function g0(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){g0(t,l===void 0?new hh(o,i,e):new uh(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new fh(o),g0(t,m)),t=m}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);vv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function v0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xv=37297,yv=0;function _v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var x0=new rt;function bv(i){dt._getMatrix(x0,dt.workingColorSpace,i);let e=`mat3( ${x0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function y0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(e),o)}else return r}function Mv(i,e){let t=bv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wv={[Rc]:"Linear",[Cc]:"Reinhard",[Lc]:"Cineon",[Ic]:"ACESFilmic",[Dc]:"AgX",[Fc]:"Neutral",[Pc]:"Custom"};function Sv(i,e){let t=wv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new te;function Av(){dt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Ev(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function _0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function b0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(Cv,Lv)}function Lv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(Iv,Pv)}function Pv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Dv={[Cr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Fv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bv={[Pi]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uv={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ov(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Fv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Nv(t),m=kv(t),u=Tv(t),g=Ev(r),x=s.createProgram(),R,y,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),R.length>0&&(R+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),y.length>0&&(y+=`
`)):(R=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),y=[w0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Mv("linearToOutputTexel",t.outputColorSpace),Av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=dh(a),a=_0(a,t),a=b0(a,t),o=dh(o),o=_0(o,t),o=b0(o,t),a=M0(a),o=M0(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,R=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,y=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=h+R+a,S=h+y+o,A=v0(s,s.VERTEX_SHADER,_),T=v0(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(f){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(x)||"",b=s.getShaderInfoLog(A)||"",E=s.getShaderInfoLog(T)||"",I=v.trim(),C=b.trim(),P=E.trim(),N=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let W=y0(s,A,"vertex"),q=y0(s,T,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+I+`
`+W+`
`+q)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(C===""||P==="")&&(G=!1);G&&(f.diagnostics={runnable:N,programLog:I,vertexShader:{log:C,prefix:R},fragmentShader:{log:P,prefix:y}})}s.deleteShader(A),s.deleteShader(T),p=new Vs(s,x),w=Rv(s,x)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,xv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var zv=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Hv(i){return i===Di||i===Nr||i===Ur}function Gv(i,e,t,n,s,r){let a=new mr,o=new ph,c=new Set,l=[],d=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,w,D,f,v,b){let E=f.fog,I=v.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?f.environment:null,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=e.get(p.envMap||C,P),G=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=q!==void 0?q.length:0,O=0;I.morphAttributes.position!==void 0&&(O=1),I.morphAttributes.normal!==void 0&&(O=2),I.morphAttributes.color!==void 0&&(O=3);let F,z,V,j;if(G){let Ue=$n[G];F=Ue.vertexShader,z=Ue.fragmentShader}else{F=p.vertexShader,z=p.fragmentShader;let Ue=o.getVertexShaderStage(p),We=o.getFragmentShaderStage(p);o.update(p,Ue,We),V=Ue.id,j=We.id}let Q=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),k=v.isInstancedMesh===!0,he=v.isBatchedMesh===!0,ae=!!p.map,Y=!!p.matcap,le=!!N,J=le&&N.isPMREMTexture===!0,se=!!p.aoMap,xe=!!p.lightMap,we=!!p.bumpMap&&p.wireframe===!1,ge=!!p.normalMap,De=!!p.displacementMap,Le=!!p.emissiveMap,Re=!!p.metalnessMap,ie=!!p.roughnessMap,Te=p.anisotropy>0,U=p.clearcoat>0,de=p.diffuseRoughness>0,Fe=p.dispersion>0,Ne=p.retroreflectivity>0,Se=p.iridescence>0,st=p.sheen>0,Ye=p.transmission>0,ze=Te&&!!p.anisotropyMap,H=U&&!!p.clearcoatMap,L=U&&!!p.clearcoatNormalMap,oe=U&&!!p.clearcoatRoughnessMap,Ce=de&&!!p.diffuseRoughnessMap,Me=Se&&!!p.iridescenceMap,$=Se&&!!p.iridescenceThicknessMap,re=st&&!!p.sheenColorMap,ne=st&&!!p.sheenRoughnessMap,ce=!!p.specularMap,Ae=!!p.specularColorMap,Ie=!!p.specularIntensityMap,X=Ye&&!!p.transmissionMap,me=Ye&&!!p.thicknessMap,ye=!!p.gradientMap,_e=!!p.alphaMap,Ee=p.alphaTest>0,be=!!p.alphaHash,Be=!!p.extensions,ue=Jn;p.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ze=J?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,He={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:F,fragmentShader:z,defines:p.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:he,batchingColor:he&&v._colorsTexture!==null,instancing:k,instancingColor:k&&v.instanceColor!==null,instancingMorph:k&&v.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ae,matcap:Y,envMap:le,envMapMode:le&&N.mapping,envMapPMREM:J,envMapMaxLod:J?Ze.length-1:null,envMapSize:J?Ze[0].width:null,aoMap:se,lightMap:xe,bumpMap:we,normalMap:ge,displacementMap:De,emissiveMap:Le,normalMapObjectSpace:ge&&p.normalMapType===Xu,normalMapTangentSpace:ge&&p.normalMapType===Wc,packedNormalMap:ge&&p.normalMapType===Wc&&Hv(p.normalMap.format),metalnessMap:Re,roughnessMap:ie,anisotropy:Te,anisotropyMap:ze,clearcoat:U,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:oe,diffuseRoughness:de,diffuseRoughnessMap:Ce,dispersion:Fe,retroreflection:Ne,iridescence:Se,iridescenceMap:Me,iridescenceThicknessMap:$,sheen:st,sheenColorMap:re,sheenRoughnessMap:ne,specularMap:ce,specularColorMap:Ae,specularIntensityMap:Ie,transmission:Ye,transmissionMap:X,thicknessMap:me,gradientMap:ye,opaque:p.transparent===!1&&p.blending===Hs&&p.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:be,combine:p.combine,mapUv:ae&&g(p.map.channel),aoMapUv:se&&g(p.aoMap.channel),lightMapUv:xe&&g(p.lightMap.channel),bumpMapUv:we&&g(p.bumpMap.channel),normalMapUv:ge&&g(p.normalMap.channel),displacementMapUv:De&&g(p.displacementMap.channel),emissiveMapUv:Le&&g(p.emissiveMap.channel),metalnessMapUv:Re&&g(p.metalnessMap.channel),roughnessMapUv:ie&&g(p.roughnessMap.channel),anisotropyMapUv:ze&&g(p.anisotropyMap.channel),clearcoatMapUv:H&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:L&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:$&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:re&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(p.sheenRoughnessMap.channel),specularMapUv:ce&&g(p.specularMap.channel),specularColorMapUv:Ae&&g(p.specularColorMap.channel),specularIntensityMapUv:Ie&&g(p.specularIntensityMap.channel),transmissionMapUv:X&&g(p.transmissionMap.channel),thicknessMapUv:me&&g(p.thicknessMap.channel),alphaMapUv:_e&&g(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ge||Te),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!I.attributes.uv&&(ae||_e),fog:!!E,useFog:p.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Z,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ae&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:Le&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===It,flipSided:p.side===Lt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Be&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&p.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function R(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)w.push(D),w.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(y(w,p),h(w,p)),w.push(p.customProgramCacheKey),w.join()}function y(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function h(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=u[p.type],D;if(w){let f=$n[w];D=s0.clone(f.uniforms)}else D=p.uniforms;return D}function S(p,w){let D=d.get(w);return D!==void 0?++D.usedTimes:(D=new Ov(i,w,p,s),l.push(D),d.set(w,D)),D}function A(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),d.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:R,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:l,dispose:M}}function Vv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function S0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function A0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,x,R,y,h){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:g,material:x,materialVariant:a(u),groupOrder:R,renderOrder:u.renderOrder,z:y,group:h},i[e]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=x,_.materialVariant=a(u),_.groupOrder=R,_.renderOrder=u.renderOrder,_.z=y,_.group=h),e++,_}function c(u,g,x,R,y,h,_){_.reversedDepth===!0&&(y=-y);let S=o(u,g,x,R,y,h);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(u,g,x,R,y,h){let _=o(u,g,x,R,y,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function d(u,g){t.length>1&&t.sort(u||Wv),n.length>1&&n.sort(g||S0),s.length>1&&s.sort(g||S0)}function m(){for(let u=e,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:d}}function Xv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new A0,i.set(n,[a])):s>=r.length?(a=new A0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new lt};break;case"SpotLight":t={position:new te,direction:new te,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qv=0;function jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jv(i){let e=new Yv,t=qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new te,r=new bt,a=new bt;function o(l){let d=0,m=0,u=0,g=0,x=0,R=0,y=0,h=0,_=0,S=0,A=0,T=0,M=0,p=0,w=0,D=0;l.sort(jv);for(let v=0,b=l.length;v<b;v++){let E=l[v],I=E.color,C=E.intensity,P=E.distance,N=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Di?N=E.shadow.map.texture:N=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)d+=I.r*C,m+=I.g*C,u+=I.b*C;else if(E.isSunLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,q=t.get(E);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=N;let K=W.getViewportCount();for(let O=0;O<K;O++)n.sunShadowMatrix[R+O]=W.getMatrix(O),n.sunShadowCascade[R+O]=W._cascadeData[O];R+=K,x++}n.sun[g]=G,g++}else if(E.isDirectionalLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,q=t.get(E);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[y]=q,n.directionalShadowMap[y]=N,n.directionalShadowMatrix[y]=E.shadow.matrix,T++}n.directional[y]=G,y++}else if(E.isSpotLight){let G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(I).multiplyScalar(C),G.distance=P,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[_]=G;let W=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,W.updateMatrices(E),E.castShadow&&D++),n.spotLightMatrix[_]=W.matrix,E.castShadow){let q=t.get(E);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=N,p++}_++}else if(E.isRectAreaLight){let G=e.get(E);G.color.copy(I).multiplyScalar(C),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=G,S++}else if(E.isPointLight){let G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let W=E.shadow,q=t.get(E);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[h]=q,n.pointShadowMap[h]=N,n.pointShadowMatrix[h]=E.shadow.matrix,M++}n.point[h]=G,h++}else if(E.isHemisphereLight){let G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(C),G.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[A]=G,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=u;let f=n.hash;(f.sunLength!==g||f.directionalLength!==y||f.pointLength!==h||f.spotLength!==_||f.rectAreaLength!==S||f.hemiLength!==A||f.numSunShadows!==x||f.numDirectionalShadows!==T||f.numPointShadows!==M||f.numSpotShadows!==p||f.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=y,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,f.sunLength=g,f.directionalLength=y,f.pointLength=h,f.spotLength=_,f.rectAreaLength=S,f.hemiLength=A,f.numSunShadows=x,f.numDirectionalShadows=T,f.numPointShadows=M,f.numSpotShadows=p,f.numSpotMaps=w,n.version=Qv++)}function c(l,d){let m=0,u=0,g=0,x=0,R=0,y=0,h=d.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let A=l[_];if(A.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(A.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),x++}else if(A.isRectAreaLight){let T=n.rectArea[R];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),R++}else if(A.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),g++}else if(A.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:n}}function T0(i){let e=new Jv(i),t=[],n=[],s=[];function r(m){d.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function c(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function l(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Kv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new T0(i),e.set(s,[o])):r>=a.length?(o=new T0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,ex=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],tx=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],E0=new bt,Or=new te,lh=new te;function nx(i,e,t){let n=new Ki,s=new it,r=new it,a=new Xe,o=new qa,c=new Qa,l={},d=t.maxTextureSize,m={[Ii]:Lt,[Lt]:Ii,[It]:It},u=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Zv,fragmentShader:$v}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new Wt;x.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Rt(x,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let h=this.type;this.render=function(M,p,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||M.length===0)return;this.type===Eu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let D=i.getRenderTarget(),f=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),b=i.state;b.setBlending(Zi),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let E=h!==this.type;E&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(C=>C.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,C=M.length;I<C;I++){let P=M[I],N=P.shadow;if(N===void 0){nt("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||E===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===zs){if(P.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new dn(s.x,s.y,{format:Di,type:kn,minFilter:en,magFilter:en,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new ui(s.x,s.y,sn),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=Qn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At}else P.isPointLight?(N.map=new Hr(s.x),N.map.depthTexture=new wr(s.x,Un)):(N.map=new dn(s.x,s.y),N.map.depthTexture=new ui(s.x,s.y,Un)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=Qn,this.type===Cr?(N.map.depthTexture.compareFunction=W?Yc:Xc,N.map.depthTexture.minFilter=en,N.map.depthTexture.magFilter=en):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,w);let K=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let O=0;O<q;O++){let F=N.getCamera(O);if(P.isPointLight){let z=N.camera,V=N.matrix,j=P.distance||z.far;j!==z.far&&(z.far=j,z.updateProjectionMatrix()),Or.setFromMatrixPosition(P.matrixWorld),z.position.copy(Or),lh.copy(z.position),lh.add(ex[O]),z.up.copy(tx[O]),z.lookAt(lh),z.updateMatrixWorld(),V.makeTranslation(-Or.x,-Or.y,-Or.z),E0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(E0,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,O),i.clear();else{O===0&&(i.setRenderTarget(N.map),i.clear());let z=N.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),b.viewport(a)}n=N.getFrustum(O),A(p,w,F,P,K,this.type)}N.isPointLightShadow!==!0&&this.type===zs&&_(N,w),N.needsUpdate=!1}h=this.type,y.needsUpdate=!1,i.setRenderTarget(D,f,v)};function _(M,p){let w=e.update(R);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new dn(s.x,s.y,{format:Di,type:kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,w,u,R,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,w,g,R,null)}function S(M,p,w,D){let f=null,v=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(v!==void 0)f=v;else if(f=w.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let b=f.uuid,E=p.uuid,I=l[b];I===void 0&&(I={},l[b]=I);let C=I[E];C===void 0&&(C=f.clone(),I[E]=C,p.addEventListener("dispose",T)),f=C}if(f.visible=p.visible,f.wireframe=p.wireframe,D===zs?f.side=p.shadowSide!==null?p.shadowSide:p.side:f.side=p.shadowSide!==null?p.shadowSide:m[p.side],f.alphaMap=p.alphaMap,f.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,f.map=p.map,f.clipShadows=p.clipShadows,f.clippingPlanes=p.clippingPlanes,f.clipIntersection=p.clipIntersection,f.displacementMap=p.displacementMap,f.displacementScale=p.displacementScale,f.displacementBias=p.displacementBias,f.wireframeLinewidth=p.wireframeLinewidth,f.linewidth=p.linewidth,w.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let b=i.properties.get(f);b.light=w}return f}function A(M,p,w,D,f,v){if(M.visible===!1)return;if(M.layers.test(f)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===zs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let I=e.update(M),C=M.material;if(Array.isArray(C)){let P=I.groups;for(let N=0,G=P.length;N<G;N++){let W=P[N],q=C[W.materialIndex];if(q&&q.visible){let K=S(M,q,D,v);M.onBeforeShadow(i,M,p,w,I,K,W),i.renderBufferDirect(w,null,I,K,M,W),M.onAfterShadow(i,M,p,w,I,K,W)}}}else if(C.visible){let P=S(M,C,D,v);M.onBeforeShadow(i,M,p,w,I,P,null),i.renderBufferDirect(w,null,I,P,M,null),M.onAfterShadow(i,M,p,w,I,P,null)}}let E=M.children;for(let I=0,C=E.length;I<C;I++)A(E[I],p,w,D,f,v)}function T(M){M.target.removeEventListener("dispose",T);for(let w in l){let D=l[w],f=M.target.uuid;f in D&&(D[f].dispose(),delete D[f])}}}function ix(i,e){function t(){let X=!1,me=new Xe,ye=null,_e=new Xe(0,0,0,0);return{setMask:function(Ee){ye!==Ee&&!X&&(i.colorMask(Ee,Ee,Ee,Ee),ye=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,be,Be,ue,Ze){Ze===!0&&(Ee*=ue,be*=ue,Be*=ue),me.set(Ee,be,Be,ue),_e.equals(me)===!1&&(i.clearColor(Ee,be,Be,ue),_e.copy(me))},reset:function(){X=!1,ye=null,_e.set(-1,0,0,0)}}}function n(){let X=!1,me=!1,ye=null,_e=null,Ee=null;return{setReversed:function(be){if(me!==be){let Be=e.get("EXT_clip_control");be?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),me=be;let ue=Ee;Ee=null,this.setClear(ue)}},getReversed:function(){return me},setTest:function(be){be?Z(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(be){ye!==be&&!X&&(i.depthMask(be),ye=be)},setFunc:function(be){if(me&&(be=n0[be]),_e!==be){switch(be){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ps:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ds:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=be}},setLocked:function(be){X=be},setClear:function(be){Ee!==be&&(Ee=be,me&&(be=1-be),i.clearDepth(be))},reset:function(){X=!1,ye=null,_e=null,Ee=null,me=!1}}}function s(){let X=!1,me=null,ye=null,_e=null,Ee=null,be=null,Be=null,ue=null,Ze=null;return{setTest:function(He){X||(He?Z(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(He){me!==He&&!X&&(i.stencilMask(He),me=He)},setFunc:function(He,Ue,We){(ye!==He||_e!==Ue||Ee!==We)&&(i.stencilFunc(He,Ue,We),ye=He,_e=Ue,Ee=We)},setOp:function(He,Ue,We){(be!==He||Be!==Ue||ue!==We)&&(i.stencilOp(He,Ue,We),be=He,Be=Ue,ue=We)},setLocked:function(He){X=He},setClear:function(He){Ze!==He&&(i.clearStencil(He),Ze=He)},reset:function(){X=!1,me=null,ye=null,_e=null,Ee=null,be=null,Be=null,ue=null,Ze=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},m={},u={},g=new WeakMap,x=[],R=null,y=!1,h=null,_=null,S=null,A=null,T=null,M=null,p=null,w=new lt(0,0,0),D=0,f=!1,v=null,b=null,E=null,I=null,C=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=G>=2);let q=null,K={},O=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),z=new Xe().fromArray(O),V=new Xe().fromArray(F);function j(X,me,ye,_e){let Ee=new Uint8Array(4),be=i.createTexture();i.bindTexture(X,be),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ye;Be++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(me+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return be}let Q={};Q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Is),ge(!1),De(bc),Z(i.CULL_FACE),xe(Zi);function Z(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function k(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function he(X,me){return X===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===me&&u[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),u[i.DRAW_FRAMEBUFFER]=me,u[i.READ_FRAMEBUFFER]=me,!0):u[X]===me?!1:(i.bindFramebuffer(X,me),u[X]=me,!0)}function ae(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),u[X]||null}function Y(X,me){let ye=x,_e=!1;if(X){ye=g.get(me),ye===void 0&&(ye=[],g.set(me,ye));let Ee=X.textures;if(ye.length!==Ee.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Be=Ee.length;be<Be;be++)ye[be]=i.COLOR_ATTACHMENT0+be;ye.length=Ee.length,_e=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ye)}function le(X){return R!==X?(i.useProgram(X),R=X,!0):!1}let J={[$i]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};J[Lu]=i.MIN,J[Iu]=i.MAX;let se={[co]:i.ZERO,[ho]:i.ONE,[Pu]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[uo]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[Bu]:i.ONE_MINUS_DST_COLOR,[fo]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(X,me,ye,_e,Ee,be,Be,ue,Ze,He){if(X===Zi){y===!0&&(k(i.BLEND),y=!1);return}if(y===!1&&(Z(i.BLEND),y=!0),X!==lo){if(X!==h||He!==f){if((_!==$i||T!==$i)&&(i.blendEquation(i.FUNC_ADD),_=$i,T=$i),He)switch(X){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",X);break}else switch(X){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",X);break}S=null,A=null,M=null,p=null,w.set(0,0,0),D=0,h=X,f=He}return}Ee=Ee||me,be=be||ye,Be=Be||_e,(me!==_||Ee!==T)&&(i.blendEquationSeparate(J[me],J[Ee]),_=me,T=Ee),(ye!==S||_e!==A||be!==M||Be!==p)&&(i.blendFuncSeparate(se[ye],se[_e],se[be],se[Be]),S=ye,A=_e,M=be,p=Be),(ue.equals(w)===!1||Ze!==D)&&(i.blendColor(ue.r,ue.g,ue.b,Ze),w.copy(ue),D=Ze),h=X,f=!1}function we(X,me){X.side===It?k(i.CULL_FACE):Z(i.CULL_FACE);let ye=X.side===Lt;me&&(ye=!ye),ge(ye),X.blending===Hs&&X.transparent===!1?xe(Zi):xe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let _e=X.stencilWrite;o.setTest(_e),_e&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Re(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function De(X){X!==Au?(Z(i.CULL_FACE),X!==b&&(X===bc?i.cullFace(i.BACK):X===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),b=X}function Le(X){X!==E&&(N&&i.lineWidth(X),E=X)}function Re(X,me,ye){X?(Z(i.POLYGON_OFFSET_FILL),(I!==me||C!==ye)&&(I=me,C=ye,a.getReversed()&&(me=-me,ye=-ye),i.polygonOffset(me,ye))):k(i.POLYGON_OFFSET_FILL)}function ie(X){X?Z(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Te(X){X===void 0&&(X=i.TEXTURE0+P-1),q!==X&&(i.activeTexture(X),q=X)}function U(X,me,ye){ye===void 0&&(q===null?ye=i.TEXTURE0+P-1:ye=q);let _e=K[ye];_e===void 0&&(_e={type:void 0,texture:void 0},K[ye]=_e),(_e.type!==X||_e.texture!==me)&&(q!==ye&&(i.activeTexture(ye),q=ye),i.bindTexture(X,me||Q[X]),_e.type=X,_e.texture=me)}function de(){let X=K[q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function Se(){try{i.texSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function st(){try{i.texSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function H(){try{i.texStorage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function L(){try{i.texStorage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function oe(){try{i.texImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ce(){try{i.texImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function Me(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function $(X,me){m[X]!==me&&(i.pixelStorei(X,me),m[X]=me)}function re(X){z.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),z.copy(X))}function ne(X){V.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function ce(X,me){let ye=l.get(me);ye===void 0&&(ye=new WeakMap,l.set(me,ye));let _e=ye.get(X);_e===void 0&&(_e=i.getUniformBlockIndex(me,X.name),i.uniformBlockBinding(me,_e,_e),ye.set(X,_e))}function Ae(X,me,ye){let Ee=l.get(me).get(X);c[Ee]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ye),c[Ee]=ye)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},q=null,K={},u={},c={},g=new WeakMap,x=[],R=null,y=!1,h=null,_=null,S=null,A=null,T=null,M=null,p=null,w=new lt(0,0,0),D=0,f=!1,v=null,b=null,E=null,I=null,C=null,z.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:k,bindFramebuffer:he,getBoundFramebuffer:ae,drawBuffers:Y,useProgram:le,setBlending:xe,setMaterial:we,setFlipSided:ge,setCullFace:De,setLineWidth:Le,setPolygonOffset:Re,setScissorTest:ie,activeTexture:Te,bindTexture:U,unbindTexture:de,compressedTexImage2D:Fe,compressedTexImage3D:Ne,texImage2D:oe,texImage3D:Ce,pixelStorei:$,getParameter:Me,updateUBOMapping:ce,uniformBlockBinding:Ae,texStorage2D:H,texStorage3D:L,texSubImage2D:Se,texSubImage3D:st,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ze,scissor:re,viewport:ne,reset:Ie}}function sx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,d=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,R=new FinalizationRegistry(H=>x.delete(H)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(H,L){return y?new OffscreenCanvas(H,L):dr("canvas")}function _(H,L,oe){let Ce=1,Me=ze(H);if((Me.width>oe||Me.height>oe)&&(Ce=oe/Math.max(Me.width,Me.height)),Ce<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let $=Math.floor(Ce*Me.width),re=Math.floor(Ce*Me.height);u===void 0&&(u=h($,re));let ne=L?h($,re):u;return ne.width=$,ne.height=re,ne.getContext("2d").drawImage(H,0,0,$,re),nt("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+$+"x"+re+")."),ne}else return"data"in H&&nt("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),H;return H}function S(H){return H.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function A(H){i.generateMipmap(H)}function T(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(H,L,oe,Ce,Me,$=!1){if(H!==null){if(i[H]!==void 0)return i[H];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let re;Ce&&(re=e.get("EXT_texture_norm16"),re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=L;if(L===i.RED&&(oe===i.FLOAT&&(ne=i.R32F),oe===i.HALF_FLOAT&&(ne=i.R16F),oe===i.UNSIGNED_BYTE&&(ne=i.R8),oe===i.UNSIGNED_SHORT&&re&&(ne=re.R16_EXT),oe===i.SHORT&&re&&(ne=re.R16_SNORM_EXT)),L===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ne=i.R8UI),oe===i.UNSIGNED_SHORT&&(ne=i.R16UI),oe===i.UNSIGNED_INT&&(ne=i.R32UI),oe===i.BYTE&&(ne=i.R8I),oe===i.SHORT&&(ne=i.R16I),oe===i.INT&&(ne=i.R32I)),L===i.RG&&(oe===i.FLOAT&&(ne=i.RG32F),oe===i.HALF_FLOAT&&(ne=i.RG16F),oe===i.UNSIGNED_BYTE&&(ne=i.RG8),oe===i.UNSIGNED_SHORT&&re&&(ne=re.RG16_EXT),oe===i.SHORT&&re&&(ne=re.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ne=i.RG8UI),oe===i.UNSIGNED_SHORT&&(ne=i.RG16UI),oe===i.UNSIGNED_INT&&(ne=i.RG32UI),oe===i.BYTE&&(ne=i.RG8I),oe===i.SHORT&&(ne=i.RG16I),oe===i.INT&&(ne=i.RG32I)),L===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),oe===i.UNSIGNED_INT&&(ne=i.RGB32UI),oe===i.BYTE&&(ne=i.RGB8I),oe===i.SHORT&&(ne=i.RGB16I),oe===i.INT&&(ne=i.RGB32I)),L===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),oe===i.UNSIGNED_INT&&(ne=i.RGBA32UI),oe===i.BYTE&&(ne=i.RGBA8I),oe===i.SHORT&&(ne=i.RGBA16I),oe===i.INT&&(ne=i.RGBA32I)),L===i.RGB&&(oe===i.UNSIGNED_SHORT&&re&&(ne=re.RGB16_EXT),oe===i.SHORT&&re&&(ne=re.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),L===i.RGBA){let ce=$?ur:dt.getTransfer(Me);oe===i.FLOAT&&(ne=i.RGBA32F),oe===i.HALF_FLOAT&&(ne=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(ne=ce===_t?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&re&&(ne=re.RGBA16_EXT),oe===i.SHORT&&re&&(ne=re.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(H,L){let oe;return H?L===null||L===Un||L===es?oe=i.DEPTH24_STENCIL8:L===sn?oe=i.DEPTH32F_STENCIL8:L===Gs&&(oe=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Un||L===es?oe=i.DEPTH_COMPONENT24:L===sn?oe=i.DEPTH_COMPONENT32F:L===Gs&&(oe=i.DEPTH_COMPONENT16),oe}function w(H,L){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==At&&H.minFilter!==en?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function D(H){let L=new WeakRef(H);n.get(H).__ref=L,x.add(L),R.register(H,L,L)}function f(H){let L=n.get(H).__ref;L!==void 0&&(x.delete(L),R.unregister(L))}function v(H){E(H.target)}function b(H){I(H.target)}function E(H){H.removeEventListener("dispose",v),f(H),P(H),H.isVideoTexture&&d.delete(H),H.isHTMLTexture&&m.delete(H)}function I(H){H.removeEventListener("dispose",b),f(H),G(H)}function C(){for(let H of x){let L=H.deref();L!==void 0&&(L.isRenderTarget===!0?I(L):E(L))}x.clear(),m.clear()}function P(H){let L=n.get(H);if(L.__webglInit===void 0)return;let oe=H.source,Ce=g.get(oe);if(Ce){let Me=Ce[L.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&N(H),Object.keys(Ce).length===0&&g.delete(oe)}n.remove(H)}function N(H){let L=n.get(H);i.deleteTexture(L.__webglTexture);let oe=H.source,Ce=g.get(oe);delete Ce[L.__cacheKey],a.memory.textures--}function G(H){let L=n.get(H);L.__depthDisposeCallback&&L.__depthDisposeCallback();let oe=H.depthTexture;if(oe&&oe.renderTarget===H&&E(oe),H.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(L.__webglFramebuffer[Me]))for(let $=0;$<L.__webglFramebuffer[Me].length;$++)i.deleteFramebuffer(L.__webglFramebuffer[Me][$]);else i.deleteFramebuffer(L.__webglFramebuffer[Me]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Me])}else{if(Array.isArray(L.__webglFramebuffer))for(let Me=0;Me<L.__webglFramebuffer.length;Me++)i.deleteFramebuffer(L.__webglFramebuffer[Me]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Me=0;Me<L.__webglColorRenderbuffer.length;Me++)L.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Me]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Ce=H.textures;for(let Me=0,$=Ce.length;Me<$;Me++){let re=n.get(Ce[Me]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(Ce[Me])}n.remove(H)}let W=0;function q(){W=0}function K(){return W}function O(H){W=H}function F(){let H=W;return H>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,H}function z(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.mipmapsAutoUpdate),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function V(H,L){let oe=n.get(H);if(H.isVideoTexture&&st(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&oe.__version!==H.version){let Ce=H.image;if(Ce===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(oe,H,L);return}}else H.isExternalTexture&&(oe.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+L)}function j(H,L){let oe=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&oe.__version!==H.version){xe(oe,H,L);return}else H.isExternalTexture&&(oe.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+L)}function Q(H,L){let oe=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&oe.__version!==H.version){xe(oe,H,L);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+L)}function Z(H,L){let oe=n.get(H);if(H.version>0&&oe.__version!==H.version){we(oe,H,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+L)}let k={[Na]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},he={[At]:i.NEAREST,[po]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ae={[qu]:i.NEVER,[qc]:i.ALWAYS,[Qu]:i.LESS,[Xc]:i.LEQUAL,[ju]:i.EQUAL,[Yc]:i.GEQUAL,[Ju]:i.GREATER,[Ku]:i.NOTEQUAL};function Y(H,L){let oe=L.magFilter,Ce=L.minFilter;if(L.type===sn&&L.format!==Qn&&L.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((oe!==At||Ce!==At&&Ce!==po)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),oe=At,Ce=Ce!==At&&Ce!==en&&L.mipmaps.length>0?po:At),i.texParameteri(H,i.TEXTURE_WRAP_S,k[L.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,k[L.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,k[L.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,he[oe]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,he[Ce]),L.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,ae[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===At||L.minFilter!==Nc&&L.minFilter!==di||L.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let Me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function le(H,L){let oe=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",v),D(L));let Ce=L.source,Me=g.get(Ce);Me===void 0&&(Me={},g.set(Ce,Me));let $=z(L);if($!==H.__cacheKey){Me[$]===void 0&&(Me[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,oe=!0),Me[$].usedTimes++;let re=Me[H.__cacheKey];re!==void 0&&(Me[H.__cacheKey].usedTimes--,re.usedTimes===0&&N(L)),H.__cacheKey=$,H.__webglTexture=Me[$].texture}return oe}function J(H,L,oe){return Math.floor(Math.floor(H/oe)/L)}function se(H,L,oe,Ce){let $=H.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,oe,Ce,L.data);else{$.sort((Ie,X)=>Ie.start-X.start);let re=0;for(let Ie=1;Ie<$.length;Ie++){let X=$[re],me=$[Ie],ye=X.start+X.count,_e=J(me.start,L.width,4),Ee=J(X.start,L.width,4);me.start<=ye+1&&_e===Ee&&J(me.start+me.count-1,L.width,4)===_e?X.count=Math.max(X.count,me.start+me.count-X.start):(++re,$[re]=me)}$.length=re+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Ie=0,X=$.length;Ie<X;Ie++){let me=$[Ie],ye=Math.floor(me.start/4),_e=Math.ceil(me.count/4),Ee=ye%L.width,be=Math.floor(ye/L.width),Be=_e,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Ee,be,Be,ue,oe,Ce,L.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function xe(H,L,oe){let Ce=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ce=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ce=i.TEXTURE_3D);let Me=le(H,L),$=L.source;t.bindTexture(Ce,H.__webglTexture,i.TEXTURE0+oe);let re=n.get($);if($.version!==re.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ue=dt.getPrimaries(dt.workingColorSpace),Ze=L.colorSpace===xn?null:dt.getPrimaries(L.colorSpace),He=L.colorSpace===xn||ue===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let ce=_(L.image,!1,s.maxTextureSize);ce=Ye(L,ce);let Ae=r.convert(L.format,L.colorSpace),Ie=r.convert(L.type),X=M(L.internalFormat,Ae,Ie,L.normalized,L.colorSpace,L.isVideoTexture);Y(Ce,L);let me,ye=L.mipmaps,_e=L.isVideoTexture!==!0,Ee=re.__version===void 0||Me===!0,be=$.dataReady,Be=w(L,ce);if(L.isDepthTexture)X=p(L.format===Kn,L.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,X,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,X,ce.width,ce.height,0,Ae,Ie,null));else if(L.isDataTexture)if(ye.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Be,X,ye[0].width,ye[0].height);for(let ue=0,Ze=ye.length;ue<Ze;ue++)me=ye[ue],_e?be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,me.width,me.height,Ae,Ie,me.data):t.texImage2D(i.TEXTURE_2D,ue,X,me.width,me.height,0,Ae,Ie,me.data);L.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,Be,X,ce.width,ce.height),be&&se(L,ce,Ae,Ie)):t.texImage2D(i.TEXTURE_2D,0,X,ce.width,ce.height,0,Ae,Ie,ce.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,X,ye[0].width,ye[0].height,ce.depth);for(let ue=0,Ze=ye.length;ue<Ze;ue++)if(me=ye[ue],L.format!==vn)if(Ae!==null)if(_e){if(be)if(L.layerUpdates.size>0){let He=th(me.width,me.height,L.format,L.type);for(let Ue of L.layerUpdates){let We=me.data.subarray(Ue*He/me.data.BYTES_PER_ELEMENT,(Ue+1)*He/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ue,me.width,me.height,1,Ae,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,me.width,me.height,ce.depth,Ae,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,X,me.width,me.height,ce.depth,0,me.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,me.width,me.height,ce.depth,Ae,Ie,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,X,me.width,me.height,ce.depth,0,Ae,Ie,me.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,Be,X,ye[0].width,ye[0].height);for(let ue=0,Ze=ye.length;ue<Ze;ue++)me=ye[ue],L.format!==vn?Ae!==null?_e?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,X,me.width,me.height,0,me.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,me.width,me.height,Ae,Ie,me.data):t.texImage2D(i.TEXTURE_2D,ue,X,me.width,me.height,0,Ae,Ie,me.data)}else if(L.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,X,ce.width,ce.height,ce.depth),be)if(L.layerUpdates.size>0){let ue=th(ce.width,ce.height,L.format,L.type);for(let Ze of L.layerUpdates){let He=ce.data.subarray(Ze*ue/ce.data.BYTES_PER_ELEMENT,(Ze+1)*ue/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ce.width,ce.height,1,Ae,Ie,He)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ie,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,ce.width,ce.height,ce.depth,0,Ae,Ie,ce.data);else if(L.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,Be,X,ce.width,ce.height,ce.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ie,ce.data)):t.texImage3D(i.TEXTURE_3D,0,X,ce.width,ce.height,ce.depth,0,Ae,Ie,ce.data);else if(L.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,Be,X,ce.width,ce.height);else{let ue=ce.width,Ze=ce.height;for(let He=0;He<Be;He++)t.texImage2D(i.TEXTURE_2D,He,X,ue,Ze,0,Ae,Ie,null),ue>>=1,Ze>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ue){ue.appendChild(ce),m.add(L),ue.onpaint=We=>{let at=We.changedElements;for(let Pt of m)at.includes(Pt.image)&&(Pt.needsUpdate=!0)},ue.requestPaint();return}let Ze;try{Ze=ue.getElementImageDefaultSize(ce)}catch(We){if(We.name!=="InvalidStateError")throw We;ue.requestPaint();return}let He=Math.ceil(Ze.width),Ue=Math.ceil(Ze.height);if(He===0||Ue===0)return;(Ee||H.__width!==He||H.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=He,H.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:He,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(_e&&Ee){let ue=ze(ye[0]);t.texStorage2D(i.TEXTURE_2D,Be,X,ue.width,ue.height)}for(let ue=0,Ze=ye.length;ue<Ze;ue++)me=ye[ue],_e?be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ae,Ie,me):t.texImage2D(i.TEXTURE_2D,ue,X,Ae,Ie,me);L.generateMipmaps=!1}else if(_e){if(Ee){let ue=ze(ce);t.texStorage2D(i.TEXTURE_2D,Be,X,ue.width,ue.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ie,ce)}else t.texImage2D(i.TEXTURE_2D,0,X,Ae,Ie,ce);S(L)&&L.mipmapsAutoUpdate===!0&&A(Ce),re.__version=$.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function we(H,L,oe){if(L.image.length!==6)return;let Ce=le(H,L),Me=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+oe);let $=n.get(Me);if(Me.version!==$.__version||Ce===!0){t.activeTexture(i.TEXTURE0+oe);let re=dt.getPrimaries(dt.workingColorSpace),ne=L.colorSpace===xn?null:dt.getPrimaries(L.colorSpace),ce=L.colorSpace===xn||re===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ae=L.isCompressedTexture||L.image[0].isCompressedTexture,Ie=L.image[0]&&L.image[0].isDataTexture,X=[];for(let Ue=0;Ue<6;Ue++)!Ae&&!Ie?X[Ue]=_(L.image[Ue],!0,s.maxCubemapSize):X[Ue]=Ie?L.image[Ue].image:L.image[Ue],X[Ue]=Ye(L,X[Ue]);let me=X[0],ye=r.convert(L.format,L.colorSpace),_e=r.convert(L.type),Ee=M(L.internalFormat,ye,_e,L.normalized,L.colorSpace),be=L.isVideoTexture!==!0,Be=$.__version===void 0||Ce===!0,ue=Me.dataReady,Ze=w(L,me);Y(i.TEXTURE_CUBE_MAP,L);let He;if(L.isDepthTexture){if(Ee=p(L.format===Kn,L.type),Be)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,me.width,me.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,me.width,me.height,0,ye,_e,null)}else if(Ae){be&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,me.width,me.height);for(let Ue=0;Ue<6;Ue++){He=X[Ue].mipmaps;for(let We=0;We<He.length;We++){let at=He[We];L.format!==vn?ye!==null?be?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We,0,0,at.width,at.height,ye,at.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We,Ee,at.width,at.height,0,at.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We,0,0,at.width,at.height,ye,_e,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We,Ee,at.width,at.height,0,ye,_e,at.data)}}}else{if(He=L.mipmaps,be&&Be){He.length>0&&Ze++;let Ue=ze(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Ie){be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,X[Ue].width,X[Ue].height,ye,_e,X[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,X[Ue].width,X[Ue].height,0,ye,_e,X[Ue].data);for(let We=0;We<He.length;We++){let Pt=He[We].image[Ue].image;be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We+1,0,0,Pt.width,Pt.height,ye,_e,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We+1,Ee,Pt.width,Pt.height,0,ye,_e,Pt.data)}}else{be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ye,_e,X[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ee,ye,_e,X[Ue]);for(let We=0;We<He.length;We++){let at=He[We];be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We+1,0,0,ye,_e,at.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,We+1,Ee,ye,_e,at.image[Ue])}}}S(L)&&L.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),$.__version=Me.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function ge(H,L,oe,Ce,Me,$){let re=r.convert(oe.format,oe.colorSpace),ne=r.convert(oe.type),ce=M(oe.internalFormat,re,ne,oe.normalized,oe.colorSpace),Ae=n.get(L),Ie=n.get(oe);if(Ie.__renderTarget=L,!Ae.__hasExternalTextures){let X=Math.max(1,L.width>>$),me=Math.max(1,L.height>>$);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,$,ce,X,me,L.depth,0,re,ne,null):t.texImage2D(Me,$,ce,X,me,0,re,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),Se(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,Me,Ie.__webglTexture,0,Ne(L)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ce,Me,Ie.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(H,L,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,H),L.depthBuffer){let Ce=L.depthTexture,Me=Ce&&Ce.isDepthTexture?Ce.type:null,$=p(L.stencilBuffer,Me),re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(L),$,L.width,L.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(L),$,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,$,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,H)}else{let Ce=L.textures;for(let Me=0;Me<Ce.length;Me++){let $=Ce[Me],re=r.convert($.format,$.colorSpace),ne=r.convert($.type),ce=M($.internalFormat,re,ne,$.normalized,$.colorSpace);Se(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(L),ce,L.width,L.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(L),ce,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ce,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(H,L,oe){let Ce=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(L.depthTexture);Me.__renderTarget=L;let $=Ce?L.depthTexture.image[0]:L.depthTexture.image;(!Me.__webglTexture||$.width!==L.width||$.height!==L.height)&&($.width=L.width,$.height=L.height,L.depthTexture.needsUpdate=!0),Ce?Z(L.depthTexture,0):V(L.depthTexture,0);let re=Me.__webglTexture,ne=Ne(L),ce=Ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,Ae=L.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Qn)Se(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,re,0);else if(L.depthTexture.format===Kn)Se(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,ce,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,ce,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(H){let L=n.get(H),oe=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let Ce=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ce){let Me=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ce.removeEventListener("dispose",Me)};Ce.addEventListener("dispose",Me),L.__depthDisposeCallback=Me}L.__boundDepthTexture=Ce}if(H.depthTexture&&!L.__autoAllocateDepthBuffer)if(oe)for(let Ce=0;Ce<6;Ce++)Le(L.__webglFramebuffer[Ce],H,Ce);else H.texture.mipmaps.length>0?Le(L.__webglFramebuffer[0],H,0):Le(L.__webglFramebuffer,H,0);else if(oe){L.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Ce]),L.__webglDepthbuffer[Ce]===void 0)L.__webglDepthbuffer[Ce]=i.createRenderbuffer(),De(L.__webglDepthbuffer[Ce],H,!1);else{let Me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer[Ce];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,$)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),De(L.__webglDepthbuffer,H,!1);else{let Me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(H,L,oe){let Ce=n.get(H);L!==void 0&&ge(Ce.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&Re(H)}function Te(H){let L=H.texture,oe=n.get(H),Ce=n.get(L);H.addEventListener("dispose",b),D(H);let Me=H.textures,$=H.isWebGLCubeRenderTarget===!0,re=Me.length>1;if(re||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture()),Ce.__version=L.version,a.memory.textures++),$){oe.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(L.mipmaps.length>0){oe.__webglFramebuffer[ne]=[];for(let ce=0;ce<L.mipmaps.length;ce++)oe.__webglFramebuffer[ne][ce]=i.createFramebuffer()}else oe.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(L.mipmaps.length>0){oe.__webglFramebuffer=[];for(let ne=0;ne<L.mipmaps.length;ne++)oe.__webglFramebuffer[ne]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(re)for(let ne=0,ce=Me.length;ne<ce;ne++){let Ae=n.get(Me[ne]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&Se(H)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let ne=0;ne<Me.length;ne++){let ce=Me[ne];oe.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[ne]);let Ae=r.convert(ce.format,ce.colorSpace),Ie=r.convert(ce.type),X=M(ce.internalFormat,Ae,Ie,ce.normalized,ce.colorSpace,H.isXRRenderTarget===!0),me=Ne(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,X,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,oe.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),De(oe.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Ce.__webglTexture),Y(i.TEXTURE_CUBE_MAP,L);for(let ne=0;ne<6;ne++)if(L.mipmaps.length>0)for(let ce=0;ce<L.mipmaps.length;ce++)ge(oe.__webglFramebuffer[ne][ce],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ce);else ge(oe.__webglFramebuffer[ne],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(L)?A(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(re){for(let ne=0,ce=Me.length;ne<ce;ne++){let Ae=Me[ne],Ie=n.get(Ae),X=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Ie.__webglTexture),Y(X,Ae),ge(oe.__webglFramebuffer,H,Ae,i.COLOR_ATTACHMENT0+ne,X,0),S(Ae)&&A(X)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ne=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,Ce.__webglTexture),Y(ne,L),L.mipmaps.length>0)for(let ce=0;ce<L.mipmaps.length;ce++)ge(oe.__webglFramebuffer[ce],H,L,i.COLOR_ATTACHMENT0,ne,ce);else ge(oe.__webglFramebuffer,H,L,i.COLOR_ATTACHMENT0,ne,0);S(L)?A(ne):L.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Re(H)}function U(H){let L=H.textures;for(let oe=0,Ce=L.length;oe<Ce;oe++){let Me=L[oe];if(S(Me)&&Me.mipmapsAutoUpdate===!0){let $=T(H),re=n.get(Me).__webglTexture;t.bindTexture($,re),A($),t.unbindTexture()}}}let de=[];function Fe(H){if(H.samples>0){if(Se(H)===!1){let L=H.textures,oe=H.width,Ce=H.height,Me=i.COLOR_BUFFER_BIT,$=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(H),ne=L.length>1;if(ne)for(let Ae=0;Ae<L.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Ae=0;Ae<L.length;Ae++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);let Ie=n.get(L[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,oe,Ce,0,0,oe,Ce,Me,i.NEAREST),c===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+Ae),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&de.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Ae=0;Ae<L.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);let Ie=n.get(L[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let L=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Ne(H){return Math.min(s.maxSamples,H.samples)}function Se(H){let L=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function st(H){let L=a.render.frame;d.get(H)!==L&&(d.set(H,L),H.update())}function Ye(H,L){let oe=H.colorSpace,Ce=H.format,Me=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||oe!==hr&&oe!==xn&&(dt.getTransfer(oe)===_t?(Ce!==vn||Me!==gn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",oe)),L}function ze(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=q,this.getTextureUnits=K,this.setTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=ie,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=C}function rx(i,e){function t(n,s=xn){let r,a=dt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===vn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Fr||n===Br)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Mo||n===wo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===To||n===Eo||n===Ro||n===Co||n===Nr||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===To)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Do||n===Fo||n===Bo||n===No||n===Uo||n===ko||n===Oo||n===zo||n===Ho||n===Go||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===jo||n===Ur||n===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:ax,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,m=null,u=null,g=null,x=null,R=typeof XRWebGLBinding<"u",y=new gh,h={},_=t.getContextAttributes(),S=null,A=null,T=[],M=[],p=new it,w=null,D=null,f=new $t;f.viewport=new Xe;let v=new $t;v.viewport=new Xe;let b=[f,v],E=new ao,I=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let V=T[z];return V===void 0&&(V=new Ns,T[z]=V),V.getTargetRaySpace()},this.getControllerGrip=function(z){let V=T[z];return V===void 0&&(V=new Ns,T[z]=V),V.getGripSpace()},this.getHand=function(z){let V=T[z];return V===void 0&&(V=new Ns,T[z]=V),V.getHandSpace()};function P(z){let V=M.indexOf(z.inputSource);if(V===-1)return;let j=T[V];j!==void 0&&(j.update(z.inputSource,z.frame,l||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let z=0;z<T.length;z++){let V=M[z];V!==null&&(M[z]=null,T[z].disconnect(V))}I=null,C=null,y.reset();for(let z in h)delete h[z];if(e.setRenderTarget(S),g=null,u=null,m=null,s=null,A=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Q=null,Z=null;_.depth&&(Z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=_.stencil?Kn:Qn,Q=_.stencil?es:Un);let k={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(k),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new dn(u.textureWidth,u.textureHeight,{format:vn,type:gn,depthTexture:new ui(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new dn(g.framebufferWidth,g.framebufferHeight,{format:vn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(z){for(let V=0;V<z.removed.length;V++){let j=z.removed[V],Q=M.indexOf(j);Q>=0&&(M[Q]=null,T[Q].disconnect(j))}for(let V=0;V<z.added.length;V++){let j=z.added[V],Q=M.indexOf(j);if(Q===-1){for(let k=0;k<T.length;k++)if(k>=M.length){M.push(j),Q=k;break}else if(M[k]===null){M[k]=j,Q=k;break}if(Q===-1)break}let Z=T[Q];Z&&Z.connect(j)}}function W(z,V){V===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(V.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let V=z.near,j=z.far;y.texture!==null&&(y.depthNear>0&&(V=y.depthNear),y.depthFar>0&&(j=y.depthFar)),E.near=v.near=f.near=V,E.far=v.far=f.far=j,(I!==E.near||C!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,C=E.far),E.layers.mask=z.layers.mask|6,f.layers.mask=E.layers.mask&-5,v.layers.mask=E.layers.mask&-3;let Q=z.parent,Z=E.cameras;W(E,Q);for(let k=0;k<Z.length;k++)W(Z[k],Q);E.projectionMatrix.copy(f.projectionMatrix),E.projectionMatrixInverse.copy(f.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),q(z,E,Q)};function q(z,V,j){j===null?z.matrix.copy(V.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(V.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(V.projectionMatrix),z.projectionMatrixInverse.copy(V.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Oa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(z){return h[z]};let K=null;function O(z,V){if(d=V.getViewerPose(l||a),x=V,d!==null){let j=d.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let Q=!1;j.length!==E.cameras.length&&(E.cameras.length=0,Q=!0);for(let ae=0;ae<j.length;ae++){let Y=j[ae],le=null;if(g!==null)le=g.getViewport(Y);else{let se=m.getViewSubImage(u,Y);le=se.viewport,ae===0&&(e.setRenderTargetTextures(A,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(A))}let J=b[ae];J===void 0&&(J=new $t,J.layers.enable(ae),J.viewport=new Xe,b[ae]=J),J.matrix.fromArray(Y.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Y.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(le.x,le.y,le.width,le.height),ae===0&&(E.matrix.copy(J.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Q===!0&&E.cameras.push(J)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){m=n.getBinding();let ae=m.getDepthInformation(j[0]);ae&&ae.isValid&&ae.texture&&y.init(ae,s.renderState)}if(Z&&Z.includes("camera-access")&&R){e.state.unbindTexture(),m=n.getBinding();for(let ae=0;ae<j.length;ae++){let Y=j[ae].camera;if(Y){let le=h[Y];le||(le=new Sr,h[Y]=le);let J=m.getCameraImage(Y);le.sourceTexture=J}}}}for(let j=0;j<T.length;j++){let Q=M[j],Z=T[j];Q!==null&&Z!==void 0&&Z.update(Q,V,l||a)}K&&K(z,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}let F=new R0;F.setAnimationLoop(O),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}},lx=new bt,k0=new rt;k0.set(-1,0,0,0,1,0,0,0,1);function cx(i,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function n(y,h){h.color.getRGB(y.fogColor.value,Zc(i)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,_,S,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),m(y,h)):h.isMeshPhongMaterial?(r(y,h),d(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&g(y,h,A)):h.isMeshMatcapMaterial?(r(y,h),x(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),R(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,_,S):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===Lt&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===Lt&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let _=e.get(h),S=_.envMap,A=_.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(k0),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,_,S){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*_,y.scale.value=S*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function d(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function m(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function g(y,h,_){y.ior.value=h.ior,h.diffuseRoughness>0&&(y.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Lt&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=_.texture,y.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,h){h.matcap&&(y.matcap.value=h.matcap)}function R(y,h){let _=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(_.matrixWorld),y.nearDistance.value=_.shadow.camera.near,y.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={};function a(_,S){let A=S.program;n.uniformBlockBinding(_,A,s[_.id])}function o(_,S){let A=s[_.id];A===void 0&&(x(_),A=c(_),s[_.id]=A,_.addEventListener("dispose",y));let T=S.program;n.updateUBOMapping(_,T);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),A=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],A=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,p=A.length;M<p;M++){let w=A[M];if(Array.isArray(w))for(let D=0,f=w.length;D<f;D++)d(w[D],M,D,T);else d(w,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,S,A,T){if(u(_,S,A,T)===!0){let M=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let D=0;D<p.length;D++){let f=p[D],v=R(f,!0);m(f,_.__data,w),w+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function m(_,S,A){typeof _=="number"||typeof _=="boolean"?S[A]=_:_.isMatrix3?(S[A]=_.elements[0],S[A+1]=_.elements[1],S[A+2]=_.elements[2],S[A+3]=0,S[A+4]=_.elements[3],S[A+5]=_.elements[4],S[A+6]=_.elements[5],S[A+7]=0,S[A+8]=_.elements[6],S[A+9]=_.elements[7],S[A+10]=_.elements[8],S[A+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-A),A):_.toArray(S,A)}function u(_,S,A,T){let M=_.value,p=S+"_"+A;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let w=T[p],D=!1;for(let f=0;f<M.length;f++)g(M[f],w,f)===!0&&(D=!0);return D}return g(M,T,p)}function g(_,S,A){if(S[A]===void 0)return typeof _=="number"||typeof _=="boolean"?S[A]=_:ArrayBuffer.isView(_)?S[A]=_.slice():S[A]=_.clone(),!0;{let T=S[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function x(_){let S=_.uniforms,A=0,T=16;for(let p=0,w=S.length;p<w;p++){let D=Array.isArray(S[p])?S[p]:[S[p]];for(let f=0,v=D.length;f<v;f++){let b=D[f],E=Array.isArray(b.value)?b.value:[b.value],I=Array.isArray(S[p])||Array.isArray(b.value),C=A;for(let N=0,G=E.length;N<G;N++){let W=E[N],q=R(W,I),K=A%T,O=K%q.boundary,F=K+O;A+=O,F!==0&&T-F<q.storage&&(A+=T-F),N===0&&(C=A),A+=q.storage}let P=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new P((A-C)/Float32Array.BYTES_PER_ELEMENT),b.__offset=C}}let M=A%T;return M>0&&(A+=T-M),_.__size=A,_.__cache={},this}function R(_,S){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=16,A.storage=48):_.isMatrix4?(A.boundary=16,A.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function y(_){let S=_.target;S.removeEventListener("dispose",y),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function fx(){return Zn===null&&(Zn=new Ei(ux,16,16,Di,kn),Zn.name="DFG_LUT",Zn.minFilter=en,Zn.magFilter=en,Zn.wrapS=Yn,Zn.wrapT=Yn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var il=class{constructor(e={}){let{canvas:t=$u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=gn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let R=g,y=new Set([_o,yo,xo]),h=new Set([gn,Un,Gs,es,go,vo]),_=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let f=this,v=!1,b=null,E=null,I=null,C=null;this._outputColorSpace=Zt;let P=0,N=0,G=null,W=-1,q=null,K=new Xe,O=new Xe,F=null,z=new lt(0),V=0,j=t.width,Q=t.height,Z=1,k=null,he=null,ae=new Xe(0,0,j,Q),Y=new Xe(0,0,j,Q),le=!1,J=new Ki,se=new Xa,xe=!1,we=!1,ge=new bt,De=new te,Le=new Xe,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Te(){return G===null?Z:1}let U=n;function de(B,ee){return t.getContext(B,ee)}let Fe,Ne,Se,st,Ye,ze,H,L,oe,Ce,Me,$,re,ne,ce,Ae,Ie,X,me,ye,_e,Ee,be;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),U===null){let ee="webgl2";if(U=de(ee,B),U===null)throw de(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(B){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),tt("WebGLRenderer: "+B.message),B}function Be(){Fe=new w1(U),Fe.init(),_e=new rx(U,Fe),Ne=new f1(U,Fe,e,_e),Se=new ix(U,Fe),Ne.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),E=U.createFramebuffer(),I=U.createFramebuffer(),C=U.createFramebuffer(),st=new T1(U),Ye=new Vv,ze=new sx(U,Fe,Se,Ye,Ne,_e,st),H=new M1(f),L=new Ap(U),Ee=new h1(U,L),oe=new S1(U,L,st,Ee),Ce=new R1(U,oe,L,Ee,st),X=new E1(U,Ne,ze),ce=new d1(Ye),Me=new Gv(f,H,Fe,Ne,Ee,ce),$=new cx(f,Ye),re=new Xv,ne=new Kv(Fe),Ie=new c1(f,H,Se,Ce,x,c),Ae=new nx(f,Ce,Ne),be=new hx(U,st,Ne,Se),me=new u1(U,Fe,st),ye=new A1(U,Fe,st),st.programs=Me.programs,f.capabilities=Ne,f.extensions=Fe,f.properties=Ye,f.renderLists=re,f.shadowMap=Ae,f.state=Se,f.info=st}R!==gn&&(D=new L1(R,t.width,t.height,o,s,r));let ue=new vh(f,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let B=Fe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Fe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(B){B===void 0||B===Z||(Z=B,this.setSize(j,Q,!1))},this.getSize=function(B){return B.set(j,Q)},this.setSize=function(B,ee,ve=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=B,Q=ee,t.width=Math.floor(B*Z),t.height=Math.floor(ee*Z),ve===!0&&(t.style.width=B+"px",t.style.height=ee+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,B,ee)},this.getDrawingBufferSize=function(B){return B.set(j*Z,Q*Z).floor()},this.setDrawingBufferSize=function(B,ee,ve){j=B,Q=ee,Z=ve,t.width=Math.floor(B*ve),t.height=Math.floor(ee*ve),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,B,ee)},this.setEffects=function(B){if(R===gn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let ee=0;ee<B.length;ee++)if(B[ee].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(K)},this.getViewport=function(B){return B.copy(ae)},this.setViewport=function(B,ee,ve,fe){B.isVector4?ae.set(B.x,B.y,B.z,B.w):ae.set(B,ee,ve,fe),Se.viewport(K.copy(ae).multiplyScalar(Te()).round())},this.getScissor=function(B){return B.copy(Y)},this.setScissor=function(B,ee,ve,fe){B.isVector4?Y.set(B.x,B.y,B.z,B.w):Y.set(B,ee,ve,fe),Se.scissor(O.copy(Y).multiplyScalar(Te()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(B){Se.setScissorTest(le=B)},this.setOpaqueSort=function(B){k=B},this.setTransparentSort=function(B){he=B},this.getClearColor=function(B){return B.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(B=!0,ee=!0,ve=!0){let fe=0;if(B){let pe=!1;if(G!==null){let ke=G.texture.format;pe=y.has(ke)}if(pe){let ke=G.texture.type,qe=h.has(ke),Oe=Ie.getClearColor(),Ge=Ie.getClearAlpha(),$e=Oe.r,et=Oe.g,ot=Oe.b;qe?(_[0]=$e,_[1]=et,_[2]=ot,_[3]=Ge,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=$e,S[1]=et,S[2]=ot,S[3]=Ge,U.clearBufferiv(U.COLOR,0,S))}else fe|=U.COLOR_BUFFER_BIT}ee&&(fe|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ve&&(fe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&U.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),b=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),D!==null&&D.dispose(),Ie.dispose(),re.dispose(),ne.dispose(),ze.dispose(),Ye.dispose(),H.dispose(),Ce.dispose(),oe.dispose(),Ee.dispose(),be.dispose(),Me.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ii),ue.removeEventListener("sessionend",ds),Ut.stop()};function Ze(B){B.preventDefault(),Jc("WebGLRenderer: Context Lost."),v=!0}function He(){Jc("WebGLRenderer: Context Restored."),v=!1;let B=st.autoReset,ee=Ae.enabled,ve=Ae.autoUpdate,fe=Ae.needsUpdate,pe=Ae.type;Be(),st.autoReset=B,Ae.enabled=ee,Ae.autoUpdate=ve,Ae.needsUpdate=fe,Ae.type=pe}function Ue(B){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function We(B){let ee=B.target;ee.removeEventListener("dispose",We),at(ee)}function at(B){Pt(B),Ye.remove(B)}function Pt(B){let ee=Ye.get(B).programs;ee!==void 0&&(ee.forEach(function(ve){Me.releaseProgram(ve)}),(B.isShaderMaterial||B.isNodeMaterial)&&Me.releaseShaderCache(B))}this.renderBufferDirect=function(B,ee,ve,fe,pe,ke){ee===null&&(ee=Re);let qe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Oe=sr(B,ee,ve,fe,pe);Se.setMaterial(fe,qe);let Ge=ve.index,$e=1;if(fe.wireframe===!0){if(Ge=oe.getWireframeAttribute(ve),Ge===void 0)return;$e=2}let et=ve.drawRange,ot=ve.attributes.position,je=et.start*$e,ct=(et.start+et.count)*$e;ke!==null&&(je=Math.max(je,ke.start*$e),ct=Math.min(ct,(ke.start+ke.count)*$e)),Ge!==null?(je=Math.max(je,0),ct=Math.min(ct,Ge.count)):ot!=null&&(je=Math.max(je,0),ct=Math.min(ct,ot.count));let Tt=ct-je;if(Tt<0||Tt===1/0)return;Ee.setup(pe,fe,Oe,ve,Ge);let yt,Mt=me;if(Ge!==null&&(yt=L.get(Ge),Mt=ye,Mt.setIndex(yt)),pe.isMesh)fe.wireframe===!0?(Se.setLineWidth(fe.wireframeLinewidth*Te()),Mt.setMode(U.LINES)):Mt.setMode(U.TRIANGLES);else if(pe.isLine){let Xt=fe.linewidth;Xt===void 0&&(Xt=1),Se.setLineWidth(Xt*Te()),pe.isLineSegments?Mt.setMode(U.LINES):pe.isLineLoop?Mt.setMode(U.LINE_LOOP):Mt.setMode(U.LINE_STRIP)}else pe.isPoints?Mt.setMode(U.POINTS):pe.isSprite&&Mt.setMode(U.TRIANGLES);if(pe.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Xt=pe._multiDrawStarts,Je=pe._multiDrawCounts,Kt=pe._multiDrawCount,vt=Ge?L.get(Ge).bytesPerElement:1,Vi=Ye.get(fe).currentProgram.getUniforms();for(let Yt=0;Yt<Kt;Yt++)Vi.setValue(U,"_gl_DrawID",Yt),Mt.render(Xt[Yt]/vt,Je[Yt])}else if(pe.isInstancedMesh)Mt.renderInstances(je,Tt,pe.count);else if(ve.isInstancedBufferGeometry){let Xt=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Je=Math.min(ve.instanceCount,Xt);Mt.renderInstances(je,Tt,Je)}else Mt.render(je,Tt)};function mt(B,ee,ve,fe){b!==null&&B.isNodeMaterial&&b.setObject(fe,B),xe===!0&&ce.setState(B,ve,!1),B.transparent===!0&&B.side===It&&B.forceSinglePass===!1?(B.side=Lt,B.needsUpdate=!0,Gi(B,ee,fe),B.side=Ii,B.needsUpdate=!0,Gi(B,ee,fe),B.side=It):Gi(B,ee,fe)}this.compile=function(B,ee,ve=null){ve===null&&(ve=B),b!==null&&b.renderStart(B,ee,ve),M=ne.get(ve),M.init(ee),w.push(M),ve.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ee.layers)&&(M.pushLight(pe),pe.castShadow&&M.pushShadow(pe))}),B!==ve&&B.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ee.layers)&&(M.pushLight(pe),pe.castShadow&&M.pushShadow(pe))}),M.setupLights(),b!==null&&b.updateLights(M.state.lightsArray),we=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,we),xe===!0&&ce.setGlobalState(this.clippingPlanes,ee),b!==null&&Ae.render(M.state.shadowsArray,ve,ee);let fe=new Set;return B.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let ke=pe.material;if(ke)if(Array.isArray(ke))for(let qe=0;qe<ke.length;qe++){let Oe=ke[qe];mt(Oe,ve,ee,pe),fe.add(Oe)}else mt(ke,ve,ee,pe),fe.add(ke)}),M=w.pop(),b!==null&&b.renderEnd(),fe},this.compileAsync=function(B,ee,ve=null){let fe=this.compile(B,ee,ve);return new Promise(pe=>{function ke(){if(fe.forEach(function(qe){let Ge=Ye.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&fe.delete(qe)}),fe.size===0){pe(B);return}setTimeout(ke,10)}Fe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Gn=null;function ni(B){Gn&&Gn(B)}function ii(){Ut.stop()}function ds(){Ut.start()}let Ut=new R0;Ut.setAnimationLoop(ni),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(B){Gn=B,ue.setAnimationLoop(B),B===null?Ut.stop():Ut.start()},ue.addEventListener("sessionstart",ii),ue.addEventListener("sessionend",ds),this.render=function(B,ee){if(ee!==void 0&&ee.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;b!==null&&b.renderStart(B,ee);let ve=ue.enabled===!0&&ue.isPresenting===!0,fe=D!==null&&(G===null||ve)&&D.begin(f,G);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ee),ee=ue.getCamera()),B.isScene===!0&&B.onBeforeRender(f,B,ee,G),M=ne.get(B,w.length),M.init(ee),M.state.textureUnits=ze.getTextureUnits(),w.push(M),ge.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?se.setFromArrayCamera(ee):J.setFromProjectionMatrix(ge,Tn,ee.reversedDepth),we=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,we),T=re.get(B,p.length),T.init(),p.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let qe=f.xr.getDepthSensingMesh();qe!==null&&cn(qe,ee,-1/0,f.sortObjects)}cn(B,ee,0,f.sortObjects),T.finish(),b!==null&&b.updateLights(M.state.lightsArray),f.sortObjects===!0&&T.sort(k,he),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&Ie.addToRenderList(T,B),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ce.beginShadows();let pe=M.state.shadowsArray;if(Ae.render(pe,B,ee),xe===!0&&ce.endShadows(),(fe&&D.hasRenderPass())===!1){let qe=T.opaque,Oe=T.transmissive;if(M.setupLights(),ee.isArrayCamera){let Ge=ee.cameras;if(Oe.length>0)for(let $e=0,et=Ge.length;$e<et;$e++){let ot=Ge[$e];ps(qe,Oe,B,ot)}ie&&Ie.render(B);for(let $e=0,et=Ge.length;$e<et;$e++){let ot=Ge[$e];hn(T,B,ot,ot.viewport)}}else Oe.length>0&&ps(qe,Oe,B,ee),ie&&Ie.render(B),hn(T,B,ee)}G!==null&&N===0&&(ze.updateMultisampleRenderTarget(G),ze.updateRenderTargetMipmap(G)),fe&&D.end(f),B.isScene===!0&&B.onAfterRender(f,B,ee),Ee.resetDefaultState(),W=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],ze.setTextureUnits(M.state.textureUnits),xe===!0&&ce.setGlobalState(f.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,b!==null&&b.renderEnd()};function cn(B,ee,ve,fe){if(B.visible===!1)return;if(B.layers.test(ee.layers)){if(B.isGroup)ve=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ee);else if(B.isLight)M.pushLight(B),B.castShadow&&M.pushShadow(B);else if(B.isSprite){let qe=ee.isArrayCamera?se:J;if(!B.frustumCulled||B.intersectsFrustum(qe)){fe&&Le.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ge);let Oe=Ce.update(B),Ge=B.material;Ge.visible&&T.push(B,Oe,Ge,ve,Le.z,null,ee)}}else if(B.isMesh||B.isLine||B.isPoints){let qe=ee.isArrayCamera?se:J;if(!B.frustumCulled||B.intersectsFrustum(qe)){let Oe=Ce.update(B),Ge=B.material;if(fe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Le.copy(B.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Le.copy(Oe.boundingSphere.center)),Le.applyMatrix4(B.matrixWorld).applyMatrix4(ge)),Array.isArray(Ge)){let $e=Oe.groups;for(let et=0,ot=$e.length;et<ot;et++){let je=$e[et],ct=Ge[je.materialIndex];ct&&ct.visible&&T.push(B,Oe,ct,ve,Le.z,je,ee)}}else Ge.visible&&T.push(B,Oe,Ge,ve,Le.z,null,ee)}}}let ke=B.children;for(let qe=0,Oe=ke.length;qe<Oe;qe++)cn(ke[qe],ee,ve,fe)}function hn(B,ee,ve,fe){let{opaque:pe,transmissive:ke,transparent:qe}=B;M.setupLightsView(ve),xe===!0&&ce.setGlobalState(f.clippingPlanes,ve),fe&&Se.viewport(K.copy(fe)),pe.length>0&&yi(pe,ee,ve),ke.length>0&&yi(ke,ee,ve),qe.length>0&&yi(qe,ee,ve),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ps(B,ee,ve,fe){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[fe.id]===void 0){let je=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[fe.id]=new dn(1,1,{generateMipmaps:!0,type:je?kn:gn,minFilter:di,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let ke=M.state.transmissionRenderTarget[fe.id],qe=fe.viewport||K;ke.setSize(qe.z*f.transmissionResolutionScale,qe.w*f.transmissionResolutionScale);let Oe=f.getRenderTarget(),Ge=f.getActiveCubeFace(),$e=f.getActiveMipmapLevel();f.setRenderTarget(ke),f.getClearColor(z),V=f.getClearAlpha(),V<1&&f.setClearColor(16777215,.5),f.clear(),ie&&Ie.render(ve);let et=f.toneMapping;f.toneMapping=Jn;let ot=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),M.setupLightsView(fe),xe===!0&&ce.setGlobalState(f.clippingPlanes,fe),yi(B,ve,fe),ze.updateMultisampleRenderTarget(ke),ze.updateRenderTargetMipmap(ke),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,Tt=ee.length;ct<Tt;ct++){let yt=ee[ct],{object:Mt,geometry:Xt,material:Je,group:Kt}=yt;if(Je.side===It&&Mt.layers.test(fe.layers)){let vt=Je.side;Je.side=Lt,Je.needsUpdate=!0,Mn(Mt,ve,fe,Xt,Je,Kt),Je.side=vt,Je.needsUpdate=!0,je=!0}}je===!0&&(ze.updateMultisampleRenderTarget(ke),ze.updateRenderTargetMipmap(ke))}f.setRenderTarget(Oe,Ge,$e),f.setClearColor(z,V),ot!==void 0&&(fe.viewport=ot),f.toneMapping=et}function yi(B,ee,ve){let fe=ee.isScene===!0?ee.overrideMaterial:null;for(let pe=0,ke=B.length;pe<ke;pe++){let qe=B[pe],{object:Oe,geometry:Ge,group:$e}=qe,et=qe.material;et.allowOverride===!0&&fe!==null&&(et=fe),Oe.layers.test(ve.layers)&&Mn(Oe,ee,ve,Ge,et,$e)}}function Mn(B,ee,ve,fe,pe,ke){b!==null&&pe.isNodeMaterial&&b.setObject(B,pe),B.onBeforeRender(f,ee,ve,fe,pe,ke),B.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),pe.onBeforeRender(f,ee,ve,fe,B,ke),pe.transparent===!0&&pe.side===It&&pe.forceSinglePass===!1?(pe.side=Lt,pe.needsUpdate=!0,f.renderBufferDirect(ve,ee,fe,pe,B,ke),pe.side=Ii,pe.needsUpdate=!0,f.renderBufferDirect(ve,ee,fe,pe,B,ke),pe.side=It):f.renderBufferDirect(ve,ee,fe,pe,B,ke),B.onAfterRender(f,ee,ve,fe,pe,ke)}function Hi(B){let ee=0;for(let ve of B)ve.texture!==null&&ee++;return ee}function Gi(B,ee,ve){ee.isScene!==!0&&(ee=Re);let fe=Ye.get(B),pe=M.state.lights,ke=M.state.shadowsArray,qe=pe.state.version,Oe=Me.getParameters(B,pe.state,ke,ee,ve,M.state.lightProbeGridArray),Ge=Me.getProgramCacheKey(Oe),$e=fe.programs;fe.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?ee.environment:null,fe.fog=ee.fog;let et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;fe.envMap=H.get(B.envMap||fe.environment,et),fe.envMapRotation=fe.environment!==null&&B.envMap===null?ee.environmentRotation:B.envMapRotation,$e===void 0&&(B.addEventListener("dispose",We),$e=new Map,fe.programs=$e,fe.programVariants=new Map);let ot=$e.get(Ge);if(ot!==void 0){if(fe.currentProgram===ot&&fe.lightsStateVersion===qe)return ms(B,Oe),ot}else Oe.uniforms=Me.getUniforms(B),b!==null&&B.isNodeMaterial&&b.build(B,ve,Oe),B.onBeforeCompile(Oe,f),ot=Me.acquireProgram(Oe,Ge),$e.set(Ge,ot),fe.uniforms=Oe.uniforms;let je=fe.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(je.clippingPlanes=ce.uniform),ms(B,Oe),fe.needsLights=na(B),fe.lightsStateVersion=qe,fe.needsLights&&(je.ambientLightColor.value=pe.state.ambient,je.sunLights.value=pe.state.sun,je.sunLightShadows.value=pe.state.sunShadow,je.directionalLights.value=pe.state.directional,je.directionalLightShadows.value=pe.state.directionalShadow,je.spotLights.value=pe.state.spot,je.spotLightShadows.value=pe.state.spotShadow,je.rectAreaLights.value=pe.state.rectArea,je.ltc_1.value=pe.state.rectAreaLTC1,je.ltc_2.value=pe.state.rectAreaLTC2,je.pointLights.value=pe.state.point,je.pointLightShadows.value=pe.state.pointShadow,je.hemisphereLights.value=pe.state.hemi,je.sunShadowMatrix.value=pe.state.sunShadowMatrix,je.sunShadowCascade.value=pe.state.sunShadowCascade,je.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,je.spotLightMatrix.value=pe.state.spotLightMatrix,je.spotLightMap.value=pe.state.spotLightMap,je.pointShadowMatrix.value=pe.state.pointShadowMatrix),fe.numLightProbeGrids=Hi(M.state.lightProbeGridArray),fe.currentProgram=ot,fe.uniformsList=null,ot}function ir(B,ee,ve,fe,pe){let ke=Ye.get(B),qe=ke.currentProgram.id+","+fe+","+pe,Oe=ke.programVariants.get(qe);return Oe===void 0?(Oe=Gi(B,ee,ve),ke.programVariants.set(qe,Oe)):(ke.currentProgram=Oe,ke.uniformsList=null,ke.outputColorSpace=fe,ke.toneMapping=pe),Oe}function si(B){if(B.uniformsList===null){let ee=B.currentProgram.getUniforms();B.uniformsList=Vs.seqWithValue(ee.seq,B.uniforms)}return B.uniformsList}function ms(B,ee){let ve=Ye.get(B);ve.outputColorSpace=ee.outputColorSpace,ve.batching=ee.batching,ve.batchingColor=ee.batchingColor,ve.instancing=ee.instancing,ve.instancingColor=ee.instancingColor,ve.instancingMorph=ee.instancingMorph,ve.skinning=ee.skinning,ve.morphTargets=ee.morphTargets,ve.morphNormals=ee.morphNormals,ve.morphColors=ee.morphColors,ve.morphTargetsCount=ee.morphTargetsCount,ve.numClippingPlanes=ee.numClippingPlanes,ve.numIntersection=ee.numClipIntersection,ve.vertexAlphas=ee.vertexAlphas,ve.vertexTangents=ee.vertexTangents,ve.toneMapping=ee.toneMapping}function sr(B,ee,ve,fe,pe){ee.isScene!==!0&&(ee=Re),ze.resetTextureUnits();let ke=ee.fog,qe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?ee.environment:null,Oe=G===null?f.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,Ge=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,$e=H.get(fe.envMap||qe,Ge),et=fe.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,ot=!!ve.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),je=!!ve.morphAttributes.position,ct=!!ve.morphAttributes.normal,Tt=!!ve.morphAttributes.color,yt=Jn;fe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(yt=f.toneMapping);let Mt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Xt=Mt!==void 0?Mt.length:0,Je=Ye.get(fe),Kt=M.state.lights;if(xe===!0&&(we===!0||B!==q)){let wt=B===q&&fe.id===W;ce.setState(fe,B,wt)}let vt=!1,Vi=!1;fe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Kt.state.version||pe.isBatchedMesh&&Je.batching===!1||!pe.isBatchedMesh&&Je.batching===!0||pe.isBatchedMesh&&Je.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Je.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Je.instancing===!1||!pe.isInstancedMesh&&Je.instancing===!0||pe.isSkinnedMesh&&Je.skinning===!1||!pe.isSkinnedMesh&&Je.skinning===!0||pe.isInstancedMesh&&Je.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Je.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Je.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Je.instancingMorph===!1&&pe.morphTexture!==null||Je.envMap!==$e||fe.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ce.numPlanes||Je.numIntersection!==ce.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==ot||Je.morphTargets!==je||Je.morphNormals!==ct||Je.morphColors!==Tt||Je.morphTargetsCount!==Xt||Je.numLightProbeGrids!==Hi(M.state.lightProbeGridArray)?vt=!0:(Je.outputColorSpace!==Oe||Je.toneMapping!==yt)&&(Vi=!0):(vt=!0,Je.__version=fe.version);let Yt=Je.currentProgram;(vt===!0||Vi===!0)&&(Yt=Vi===!0?ir(fe,ee,pe,Oe,yt):Gi(fe,ee,pe),b&&fe.isNodeMaterial&&b.onUpdateProgram(fe,Yt,Je));let ia=!1,_i=!1,Wi=!1,gt=Yt.getUniforms(),Ht=Je.uniforms;if(Se.useProgram(Yt.program)&&(ia=!0,_i=!0,Wi=!0),fe.id!==W&&(W=fe.id,_i=!0),ia||q!==B){Se.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",B.projectionMatrix),gt.setValue(U,"viewMatrix",B.matrixWorldInverse);let kt=gt.map.cameraPosition;kt!==void 0&&kt.setValue(U,De.setFromMatrixPosition(B.matrixWorld)),Ne.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&gt.setValue(U,"isOrthographic",B.isOrthographicCamera===!0),q!==B&&(q=B,_i=!0,Wi=!0)}if(Je.needsLights&&(Kt.state.sunShadowMap.length>0&&gt.setValue(U,"sunShadowMap",Kt.state.sunShadowMap,ze),Kt.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",Kt.state.directionalShadowMap,ze),Kt.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",Kt.state.spotShadowMap,ze),Kt.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",Kt.state.pointShadowMap,ze)),pe.isSkinnedMesh){gt.setOptional(U,pe,"bindMatrix"),gt.setOptional(U,pe,"bindMatrixInverse");let wt=pe.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),gt.setValue(U,"boneTexture",wt.boneTexture,ze))}pe.isBatchedMesh&&(gt.setOptional(U,pe,"batchingTexture"),gt.setValue(U,"batchingTexture",pe._matricesTexture,ze),gt.setOptional(U,pe,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",pe._indirectTexture,ze),gt.setOptional(U,pe,"batchingColorTexture"),pe._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",pe._colorsTexture,ze));let In=ve.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&X.update(pe,ve,Yt),(_i||Je.receiveShadow!==pe.receiveShadow)&&(Je.receiveShadow=pe.receiveShadow,gt.setValue(U,"receiveShadow",pe.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&ee.environment!==null&&(Ht.envMapIntensity.value=ee.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=fx()),_i){if(gt.setValue(U,"toneMappingExposure",f.toneMappingExposure),Je.needsLights&&gs(Ht,Wi),ke&&fe.fog===!0&&$.refreshFogUniforms(Ht,ke),$.refreshMaterialUniforms(Ht,fe,Z,Q,M.state.transmissionRenderTarget[B.id]),Je.needsLights&&Je.numLightProbeGrids>0){let wt=A,kt=0;for(let Vn of M.state.lightProbeGridArray)Vn.texture!==null&&(wt.textures[kt]=Vn.texture,wt.min[kt]=Vn.boundingBox.min,wt.max[kt]=Vn.boundingBox.max,wt.resolution[kt]=Vn.resolution,wt.intensity[kt]=Vn.intensity,kt++);for(let Vn in wt)wt[Vn].length=kt;Ht.probesSH.value=wt.textures,Ht.probesMin.value=wt.min,Ht.probesMax.value=wt.max,Ht.probesResolution.value=wt.resolution,Ht.probesIntensity.value=wt.intensity}Vs.upload(U,si(Je),Ht,ze)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Vs.upload(U,si(Je),Ht,ze),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&gt.setValue(U,"center",pe.center),gt.setValue(U,"modelViewMatrix",pe.modelViewMatrix),gt.setValue(U,"normalMatrix",pe.normalMatrix),gt.setValue(U,"modelMatrix",pe.matrixWorld),fe.uniformsGroups!==void 0){let wt=fe.uniformsGroups;for(let kt=0,Vn=wt.length;kt<Vn;kt++){let Zh=wt[kt];be.update(Zh,Yt),be.bind(Zh,Yt)}}return Yt}function gs(B,ee){B.ambientLightColor.needsUpdate=ee,B.sunLights.needsUpdate=ee,B.sunLightShadows.needsUpdate=ee,B.directionalLights.needsUpdate=ee,B.directionalLightShadows.needsUpdate=ee,B.pointLights.needsUpdate=ee,B.pointLightShadows.needsUpdate=ee,B.spotLights.needsUpdate=ee,B.spotLightShadows.needsUpdate=ee,B.rectAreaLights.needsUpdate=ee,B.hemisphereLights.needsUpdate=ee}function na(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(B,ee,ve){let fe=Ye.get(B);fe.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Ye.get(B.texture).__webglTexture=ee,Ye.get(B.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ve,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ee){let ve=Ye.get(B);ve.__webglFramebuffer=ee,ve.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(B,ee=0,ve=0){G=B,P=ee,N=ve;let fe=null,pe=!1,ke=!1;if(B){let Oe=Ye.get(B);if(Oe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(U.FRAMEBUFFER,Oe.__webglFramebuffer),K.copy(B.viewport),O.copy(B.scissor),F=B.scissorTest,Se.viewport(K),Se.scissor(O),Se.setScissorTest(F),W=-1;return}else if(Oe.__webglFramebuffer===void 0)ze.setupRenderTarget(B);else if(Oe.__hasExternalTextures)ze.rebindTextures(B,Ye.get(B.texture).__webglTexture,Ye.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let et=B.depthTexture;if(Oe.__boundDepthTexture!==et){if(et!==null&&Ye.has(et)&&(B.width!==et.image.width||B.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(B)}}let Ge=B.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ke=!0);let $e=Ye.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray($e[ee])?fe=$e[ee][ve]:fe=$e[ee],pe=!0):B.samples>0&&ze.useMultisampledRTT(B)===!1?fe=Ye.get(B).__webglMultisampledFramebuffer:Array.isArray($e)?fe=$e[ve]:fe=$e,K.copy(B.viewport),O.copy(B.scissor),F=B.scissorTest}else K.copy(ae).multiplyScalar(Z).round(),O.copy(Y).multiplyScalar(Z).round(),F=le;if(ve!==0&&(fe=E),Se.bindFramebuffer(U.FRAMEBUFFER,fe)&&Se.drawBuffers(B,fe),Se.viewport(K),Se.scissor(O),Se.setScissorTest(F),pe){let Oe=Ye.get(B.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Oe.__webglTexture,ve)}else if(ke){let Oe=ee;for(let Ge=0;Ge<B.textures.length;Ge++){let $e=Ye.get(B.textures[Ge]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ge,$e.__webglTexture,ve,Oe)}}else if(B!==null&&ve!==0){let Oe=Ye.get(B.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,ve)}W=-1};function Dt(B){let ee=Ye.get(B);return(ee.__readFormat!==B.format||ee.__readType!==B.type)&&(ee.__readFormat=B.format,ee.__readType=B.type,ee.__formatReadable=Ne.textureFormatReadable(B.format),ee.__typeReadable=Ne.textureTypeReadable(B.type)),ee}this.readRenderTargetPixels=function(B,ee,ve,fe,pe,ke,qe,Oe=0){if(!(B&&B.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ye.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let $e=Se.getBoundFramebuffer(U.READ_FRAMEBUFFER);Se.bindFramebuffer(U.READ_FRAMEBUFFER,Ge);try{let et=B.textures[Oe],ot=et.format,je=et.type;B.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Oe);let ct=Dt(et);if(ct.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=B.width-fe&&ve>=0&&ve<=B.height-pe&&U.readPixels(ee,ve,fe,pe,_e.convert(ot),_e.convert(je),ke)}finally{Se.bindFramebuffer(U.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(B,ee,ve,fe,pe,ke,qe,Oe=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ye.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(ee>=0&&ee<=B.width-fe&&ve>=0&&ve<=B.height-pe){let $e=Se.getBoundFramebuffer(U.READ_FRAMEBUFFER);Se.bindFramebuffer(U.READ_FRAMEBUFFER,Ge);let et=B.textures[Oe],ot=et.format,je=et.type;B.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Oe);let ct=Dt(et);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,ke.byteLength,U.STREAM_READ),U.readPixels(ee,ve,fe,pe,_e.convert(ot),_e.convert(je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(U.READ_FRAMEBUFFER,$e);let yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await t0(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ke),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Tt),U.deleteSync(yt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ee=null,ve=0){let fe=Math.pow(2,-ve),pe=Math.floor(B.image.width*fe),ke=Math.floor(B.image.height*fe),qe=ee!==null?ee.x:0,Oe=ee!==null?ee.y:0;ze.setTexture2D(B,0),Se.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,ve,0,0,qe,Oe,pe,ke),Se.unbindTexture()},this.copyTextureToTexture=function(B,ee,ve=null,fe=null,pe=0,ke=0){let qe,Oe,Ge,$e,et,ot,je,ct,Tt,yt=B.isCompressedTexture?B.mipmaps[ke]:B.image;if(ve!==null)qe=ve.max.x-ve.min.x,Oe=ve.max.y-ve.min.y,Ge=ve.isBox3?ve.max.z-ve.min.z:1,$e=ve.min.x,et=ve.min.y,ot=ve.isBox3?ve.min.z:0;else{let gt=Math.pow(2,-pe);qe=Math.floor(B.width*gt),Oe=Math.floor(B.height*gt),B.isDataArrayTexture?Ge=yt.depth:B.isData3DTexture?Ge=Math.floor(yt.depth*gt):Ge=1,$e=0,et=0,ot=0}fe!==null?(je=fe.x,ct=fe.y,Tt=fe.z):(je=0,ct=0,Tt=0);let Mt=_e.convert(ee.format),Xt=_e.convert(ee.type),Je;ee.isData3DTexture?(ze.setTexture3D(ee,0),Je=U.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ze.setTexture2DArray(ee,0),Je=U.TEXTURE_2D_ARRAY):(ze.setTexture2D(ee,0),Je=U.TEXTURE_2D),Se.activeTexture(U.TEXTURE0),Se.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ee.flipY),Se.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Se.pixelStorei(U.UNPACK_ALIGNMENT,ee.unpackAlignment);let Kt=Se.getParameter(U.UNPACK_ROW_LENGTH),vt=Se.getParameter(U.UNPACK_IMAGE_HEIGHT),Vi=Se.getParameter(U.UNPACK_SKIP_PIXELS),Yt=Se.getParameter(U.UNPACK_SKIP_ROWS),ia=Se.getParameter(U.UNPACK_SKIP_IMAGES);Se.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),Se.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),Se.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),Se.pixelStorei(U.UNPACK_SKIP_ROWS,et),Se.pixelStorei(U.UNPACK_SKIP_IMAGES,ot);let _i=B.isDataArrayTexture||B.isData3DTexture,Wi=ee.isDataArrayTexture||ee.isData3DTexture;if(B.isDepthTexture){let gt=Ye.get(B),Ht=Ye.get(ee),In=Ye.get(gt.__renderTarget),wt=Ye.get(Ht.__renderTarget);Se.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let kt=0;kt<Ge;kt++)_i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(B).__webglTexture,pe,ot+kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ye.get(ee).__webglTexture,ke,Tt+kt)),U.blitFramebuffer($e,et,$e+qe,et+Oe,je,ct,je+qe,ct+Oe,U.DEPTH_BUFFER_BIT,U.NEAREST);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(pe!==0||B.isRenderTargetTexture||Ye.has(B)){let gt=Ye.get(B),Ht=Ye.get(ee);Se.bindFramebuffer(U.READ_FRAMEBUFFER,I),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,C);for(let In=0;In<Ge;In++)_i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,pe,ot+In):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,pe),Wi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,ke,Tt+In):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,ke),pe!==0?U.blitFramebuffer($e,et,$e+qe,et+Oe,je,ct,je+qe,ct+Oe,U.COLOR_BUFFER_BIT,U.NEAREST):Wi?U.copyTexSubImage3D(Je,ke,je,ct,Tt+In,$e,et,qe,Oe):U.copyTexSubImage2D(Je,ke,je,ct,$e,et,qe,Oe);Se.bindFramebuffer(U.READ_FRAMEBUFFER,null),Se.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Wi?B.isDataTexture||B.isData3DTexture?U.texSubImage3D(Je,ke,je,ct,Tt,qe,Oe,Ge,Mt,Xt,yt.data):ee.isCompressedArrayTexture?U.compressedTexSubImage3D(Je,ke,je,ct,Tt,yt.width,yt.height,Ge,Mt,yt.data):U.texSubImage3D(Je,ke,je,ct,Tt,qe,Oe,Ge,Mt,Xt,yt):B.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ke,je,ct,qe,Oe,Mt,Xt,yt.data):B.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ke,je,ct,yt.width,yt.height,Mt,yt.data):U.texSubImage2D(U.TEXTURE_2D,ke,je,ct,qe,Oe,Mt,Xt,yt);Se.pixelStorei(U.UNPACK_ROW_LENGTH,Kt),Se.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),Se.pixelStorei(U.UNPACK_SKIP_PIXELS,Vi),Se.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),Se.pixelStorei(U.UNPACK_SKIP_IMAGES,ia),ke===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&U.generateMipmap(Je),Se.unbindTexture()},this.initRenderTarget=function(B){Ye.get(B).__webglFramebuffer===void 0&&ze.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ze.setTextureCube(B,0):B.isData3DTexture?ze.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ze.setTexture2DArray(B,0):ze.setTexture2D(B,0),Se.unbindTexture()},this.resetState=function(){P=0,N=0,G=null,Se.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Ys=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Gr=(i,e,t)=>({value:new te(i,e,t)}),O0=new Ei(new Uint8Array([255,255,255,255]),1,1);O0.needsUpdate=!0;var z0={uT:{value:0},uRes:{value:new it(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new lt},uTop:{value:new lt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Gr(.4,.8,.45),uSunC:Gr(.6,.6,.6),uSkyC:Gr(.5,.5,.5),uGndC:Gr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Xe(0,-999,0,0))},uLampC:Gr(1,.72,.4),uSh:{value:O0},uShM:{value:new bt},uShOn:{value:0}},ns=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Nt=z0;var dx="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var px=()=>new Ct({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},z0),side:It,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${dx}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ys?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var al=class{constructor(e){this.max=e;let t=this.geo=new Rr;t.setAttribute("position",new nn([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new _r(new Float32Array(e*s),s);r.setUsage(Qc),t.setAttribute(n,r)}this.mesh=new Rt(t,px()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,n,s){for(let r=0;r<e.length-(n?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var Tw=Sn(ll()),Ew=Sn(H0()),Rw=Sn(G0()),Cw=Sn(V0()),Lw=Sn(W0()),Iw=Sn(X0()),Pw=Sn(Y0());var ml=i=>new te(i[0],i[1],i[2]),yn=(i,e,t,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new bt().makeBasis(o,c,new te().crossVectors(o,c))};return new En().setFromRotationMatrix(s(ml(t),ml(n)).multiply(s(ml(i),ml(e)).transpose()))};function q0(i){let e=i.humanoid,t=_=>e.getNormalizedBoneNode(_),n=_=>e.getRawBoneNode(_),s=_=>_.getWorldPosition(new te);i.scene.updateMatrixWorld(!0);let r={};for(let _ of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[_]=s(n(_));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(_,S,A)=>{c[_]=S;let T=t(_);T&&T.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],u=[0,0,1],g=_=>_.map(S=>-S),x=(_,S,A)=>_.map((T,M)=>T+(S[M]-T)*A),R=(_,S)=>_.map((A,T)=>A-S[T]),y=(_,S)=>[_[1]*S[2]-_[2]*S[1],_[2]*S[0]-_[0]*S[2],_[0]*S[1]-_[1]*S[0]];function h(_,S){l("hips",yn(m,d,_.up,_.left)),l("spine",yn(m,d,x(_.up,_.cu,.4),x(_.left,_.cl,.35)),"hips"),l("chest",yn(m,d,x(_.up,_.cu,.8),x(_.left,_.cl,.7)),"spine"),l("upperChest",yn(m,d,_.cu,_.cl),"chest");let A=y(_.hu,_.hf);l("neck",yn(m,d,x(_.cu,_.hu,.5),x(_.cl,A,.5)),"upperChest"),l("head",yn(m,d,_.hu,A),"neck");for(let[M,p,w]of[["left","L",1],["right","R",-1]]){let D=R(_["kn"+p],_["hi"+p]),f=R(_["an"+p],_["kn"+p]),v=_.left,b=g(m);l(M+"UpperLeg",yn(b,d,D,v),"hips"),l(M+"LowerLeg",yn(b,d,f,v),M+"UpperLeg"),l(M+"Foot",yn(u,m,_["fw"+p],g(_["so"+p])),M+"LowerLeg"),l(M+"Toes",yn(u,m,_["tw"+p],x(g(_["so"+p]),m,.2)),M+"Foot");let E=R(_["el"+p],_["sh"+p]),I=_["fd"+p],C=[w,0,0],P=[0,-w,0],N=y(E,I);Math.hypot(...N)<.04&&(N=y(E,_.cf));let G=Math.max(0,E[1]/.25+.2)*.45,W=R(_["sh"+p],_.che),q=W[0]*_.cf[0]+W[1]*_.cf[1]+W[2]*_.cf[2],K=x(x(_.cl.map(j=>j*w),_.cu,G-.06+(S.br||0)*.1),_.cf,q*3.2);l(M+"Shoulder",yn(C,u,K,_.cf),"upperChest"),l(M+"UpperArm",yn(C,P,E,N),M+"Shoulder"),l(M+"LowerArm",yn(C,P,I,N),M+"UpperArm"),l(M+"Hand",c[M+"LowerArm"].clone(),M+"LowerArm");let O=S.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[Q,Z]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let k=t(M+j+Q);k&&k.rotation.set(0,0,-w*Z*O)}let F=t(M+"ThumbMetacarpal"),z=t(M+"ThumbProximal"),V=t(M+"ThumbDistal");F&&F.rotation.set(0,w*.35*O,-w*.25*O),z&&z.rotation.set(0,w*.55*O,0),V&&V.rotation.set(0,w*.6*O,0)}let T=((_.hiL[1]+_.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+_.pel[0]*a,o.y+T-r.leftUpperLeg.y,o.z+_.pel[2]*a)}return{N:t,RAW:n,wp:s,rest:r,legS:a,pose:h}}var Q0=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};var mx=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],gx=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,vx=(i,e)=>{let t=0;for(let[n,s,r,a,o,c]of mx){let l=Math.abs(e-n);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return t};var j0=(i,e,t)=>{if(e<.1||e>.63)return 0;let n=vx(e,Math.atan2(Math.abs(i)-.077,t-gx(e))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Q0(.16,.26,e)*(1-Q0(.56,.63,e))};var xh=Math.PI/2,On=(i,e,t)=>Math.max(e,Math.min(t,i)),is=(i,e,t)=>(t=On((t-i)/(e-i),0,1),t*t*(3-2*t)),vl=(i,e)=>Math.exp(-i*i/(2*e*e)),pi=(i,e,t,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],d=Math.hypot(c,l)||1e-9,m=e[0]-i[0],u=e[1]-i[1],g=Math.hypot(m,u),x=Math.acos(On((c*m+l*u)/(d*g),-1,1))*57.3;if(x>=n||d>=g*s)return[0,0,0];let R=Math.cos(x/n*xh)**2,y=R*(d<g?Math.sin(d/g*xh)**1.5:Math.cos((d-g)/(g*(s-1))*xh)**1.2)*t*.001;return[-c/d*y,-l/d*y,d<g?r*.001*R*Math.sin(d/g*Math.PI):0]},rn=(i,e,t,n)=>(s,r)=>{let a=vl(s-i[0],e)*vl(r-i[1],t)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Fi=(...i)=>(e,t)=>{let n=[0,0,0];for(let s of i){let r=s(e,t);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},xx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},gi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],gl=gi.length,mi=Object.fromEntries(gi.map((i,e)=>[i,e])),yh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],yx=([i,e,t,n,s,r,a,o,c,l])=>{let d=Math.min(12.5,s*1e3),m=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),u=[.06,e-.016],g=[.058,r+.002];return{frontM:pi([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:pi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:Fi(pi([.002,o-.02],[a+.01,o],5.2,42,1.55),rn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:Fi(pi([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),rn([.004,e+.006],.006,.006,[0,0,.8])),palp:Fi(rn([i,e-n*.95],t*.75,n*.62,[0,2.2,0]),rn([i,e+n*1.05],t*.8,n*.55,[0,-1.5,0])),orb:Fi(rn([i+.004,e-n-.014],.02,.0105,[-.3,3.6,1.6]),rn([i,e-n*.95],t*.8,n*.6,[0,1.8,0]),rn([i+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),rn([c,l],.014,.008,[-.4,-1,0])),lev:rn([i,e+n],t*.85,n*.55,[0,2.8,0]),zyg:Fi(pi(u,[s,r],d*.62,40,m(u),1.2),rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Fi(pi([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:pi(g,[s,r],d*.42,30,m([.058,r])),dep:pi([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:pi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Fi(rn([0,r-.02],.012,.008,[0,3.4,1]),rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,R)=>{let y=1-is(.012,.03,Math.hypot(x,(R-r)*1.6));return[-x*.3*y,-(R-r)*.18*y,1.6*.001*y*vl(x,.012)]},mass:Fi(rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,R)=>{let y=(1-is(.01,.022,Math.abs(x)))*vl(R-r,.007);return[0,-(R-r)*.38*y,-.4*.001*y]}),jaw:(x,R)=>{let y=is(r-.002,r-.03,R)*(1-is(.045,.07,Math.abs(x)));return[0,-6*.001*y,-1.2*.001*y]}}},_x={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function bx(i,e){let t=1-On(i.mouth*1.6,0,1),n=Math.max(is(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);e.fill(0);let r=(a,o)=>{e[mi[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*t)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*t),r("oris",.3*n*t),r("jaw",On(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),e}var Vr=(i,e,t,n,s)=>Math.abs(i[e*3]-t)+Math.abs(i[e*3+1]-n)+Math.abs(i[e*3+2]-s)<9;function J0(i,e,t){let n=xx[i.id],s=_x[i.id];if(!n)return null;let r=i.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,d=e.attributes.mb.array,m=e.attributes.ma.array,u=e.attributes.sway.array,g=[],x=[];for(let Q=0;Q<r;Q++){if(l[Q*4]!==5||u[Q])continue;let Z=Vr(c,Q,255,210,200)?0:Vr(c,Q,220,211,220)?1:Vr(c,Q,255,255,255)?2:Vr(c,Q,200,154,154)?3:Vr(c,Q,240,232,232)?4:-1;Z>=0&&(g.push(Q),x.push(Z))}let R=g.length;if(!R)return null;let y=(Q,Z)=>i.lo[Z]+a[Q*3+Z]/65535*(i.hi[Z]-i.lo[Z]),h=g.map(Q=>y(Q,0)),_=g.map(Q=>y(Q,1)),S=g.map(Q=>y(Q,2)),A=[];for(let Q=0;Q<R;Q++)!x[Q]&&S[Q]>-.02&&o[g[Q]*3+2]>20&&A.push(Q);let T=(Q,Z)=>{let k=0,he=0;for(let ae of A){let Y=(h[ae]-Q)**2+(_[ae]-Z)**2+4e-6,le=1/(Y*Y);k+=le*S[ae],he+=le}return k/he},M=.004,p=yx(n),w=gi.map(()=>[]);for(let Q=0;Q<R;Q++){let Z=h[Q],k=_[Q],he=S[Q];if(he<-.045||x[Q]===4)continue;let ae=is(-.045,-.01,he),Y=null,le=0;gi.forEach((J,se)=>{if(!(x[Q]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let xe of[1,-1]){let we=is(-.004,.004,xe*Z)*ae;if(!we)continue;let ge=p[J](xe*Z,k),De=ge[0]*xe*we*yh[se],Le=ge[1]*we*yh[se];Math.abs(De)+Math.abs(Le)+Math.abs(ge[2])<2e-5||(Y===null&&(Y=he>0?(T(Z+M,k)-T(Z-M,k))/(2*M):0,le=he>0?(T(Z,k+M)-T(Z,k-M))/(2*M):0),w[se].push(Q,xe>0?0:1,De,Le,ge[2]*we*yh[se]+On(Y,-1.5,1.5)*De+On(le,-1.5,1.5)*Le))}})}let D=w.map(Q=>Float32Array.from(Q)),f=new Float32Array(R*3),v=new Float32Array(R*3);g.forEach((Q,Z)=>{for(let k=0;k<3;k++)f[Z*3+k]=d[Q*3+k]/127*i.mo,v[Z*3+k]=m[Q*3+k]/127*i.mo});let b=new t(new Float32Array(r*3),3);b.setUsage(35048),e.setAttribute("mb",b);let E=[];{let Q=g[0],Z=Q;for(let k of g)k>Z+40&&(E.push([Q*3,(Z-Q+1)*3]),Q=k),Z=k;E.push([Q*3,(Z-Q+1)*3])}let I=new Float32Array(gl),C=new Float32Array(gl),P=new Float32Array(R*3),N={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},G=Math.min(1,(n[3]/.014)**1.5),W=gi.map(Q=>(s.g[Q]||1)*(Q==="palp"?G:1)),q=gi.map(Q=>s.r[Q]||0),K=gi.map(Q=>s.lr&&s.lr[Q]||[1,1]),O=s.r.close||0,F=gi.map(Q=>s.e&&s.e[Q]||0),z=r*7%10,V=0,j=(Q,Z)=>{P.fill(0);let k=[0,0],he=1-V;for(let le=0;le<2;le++)k[le]=On(O*he+Q[mi.orb]*.42+Q[mi.palp]*.22-Q[mi.lev]*.15,-.12,1)*(1-Z)+Z;let ae=Q[mi.jaw]*.84;for(let le=0;le<R;le++){let J=h[le]>0?k[0]:k[1];for(let se=0;se<3;se++)P[le*3+se]=f[le*3+se]*J+v[le*3+se]*ae;x[le]===4&&(P[le*3+2]=-.0024-.0016*Math.max(0,J))}for(let le=0;le<gl;le++){let J=Q[le];if(J<.004)continue;let se=D[le],xe=Math.min(1.5,J*K[le][0]),we=Math.min(1.5,J*K[le][1]);for(let ge=0;ge<se.length;ge+=5){let De=se[ge]*3,Le=se[ge+1]?we:xe;P[De]+=se[ge+2]*Le,P[De+1]+=se[ge+3]*Le,P[De+2]+=se[ge+4]*Le}}let Y=b.array;for(let le=0;le<R;le++){let J=g[le]*3;Y[J]=P[le*3],Y[J+1]=P[le*3+1],Y[J+2]=P[le*3+2]}b.clearUpdateRanges();for(let[le,J]of E)b.addUpdateRange(le,J);b.needsUpdate=!0};return{now:C,count:R,names:gi,write:j,drive(Q,Z){for(let he in N)N[he]=On(Q[he]||0,0,1);bx(N,I),z+=Z,V+=(On(N.ef*1.3+N.joy+N.grit+N.wow,0,1)-V)*(Z>0?Math.min(1,Z*4):1);let k=1+.07*Math.sin(z*31)*N.ef;for(let he=0;he<gl;he++){let ae=On((I[he]*W[he]+F[he]*N.ef)*1.2*(he===mi.mass||he===mi.palp?k:1)+q[he]*(1-.6*V)*(he===mi.zyg?1-N.ef:1),0,1.4),Y=ae>C[he];C[he]+=(ae-C[he])*(Z>0?Math.min(1,Z*(he===mi.jaw?22:Y?12:4)):1)}j(C,On(Q.blink||0,0,1))}}}var ei=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ei.push(i+e);var xl=ei.length,Bi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Bi[i+"Shoulder"]="upperChest",Bi[i+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Bi[i+e]=i+t}function Mx(i){let e={},t=new pn;for(let s of ei){let r=e[s]=new pn,a=i[s],o=Bi[s]?i[Bi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Bi[s]?e[Bi[s]]:t).add(r)}let n=q0({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{n.pose(s,r),t.updateMatrixWorld(!0),ei.forEach((o,c)=>{let l=e[o].matrixWorld.elements,d=i[o],m=c*12;for(let u=0;u<3;u++){let g=l[u],x=l[4+u],R=l[8+u];a[m+u*4]=g,a[m+u*4+1]=x,a[m+u*4+2]=R,a[m+u*4+3]=l[12+u]-(g*d[0]+x*d[1]+R*d[2])}})}}var bh=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${xl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,K0=bh+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,wx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Z0=wx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Sx=bh+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Ax="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Tx={uKey:{value:new te(-.38,.66,.65)},uKeyC:{value:new te(.86,.8,.8)},uAmb:{value:new te(.2,.2,.27)},uRim:{value:new te(.1,.12,.3)},uFog:{value:0},uFogC:{value:new te},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new bt},uSd:{value:null},uSdM:{value:new bt}},Ex=["haru","mio","tou"];function Rx(i,e){let t=e.n,n=new Int8Array(t*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,d=g=>(g=Math.max(0,Math.min(1,g)),g*g*(3-2*g)),m=(g,x,R,y)=>d(1-Math.abs(g-x)/(g<x?R:y)),u=e.joints;for(let g=0;g<t;g++){if(c[g]||l[g]>50)continue;let x=e.lo[1]+s[g*3+1]/65535*(e.hi[1]-e.lo[1]),R=r[g*3+2]/127;["left","right"].forEach((y,h)=>{let _=ei.indexOf(y+"UpperLeg"),S=_+1,A=0;for(let v=0;v<4;v++)(a[g*4+v]===_||a[g*4+v]===S)&&(A+=o[g*4+v]/255);if(A<.3)return;let T=e.lo[0]+s[g*3]/65535*(e.hi[0]-e.lo[0]),M=e.lo[2]+s[g*3+2]/65535*(e.hi[2]-e.lo[2]);n[g*4+3]=Math.round(Ex.includes(e.id)?0:j0(T,x,M)*127);let p=u[y+"UpperLeg"][1],w=u[y+"LowerLeg"][1],D=u[y+"Foot"][1];[v=>m((p-v)/(p-w),.52,.42,.4)*d(R*.9+.45),v=>m((p-v)/(p-w),.6,.28,.34)*d(-R*.9+.35),v=>m((w-v)/(w-D),.27,.22,.42)*d(-R*.8+.5)].forEach((v,b)=>{let E=v(x)*A;E>n[g*4+1]/127&&(n[g*4]=h*4+b,n[g*4+1]=Math.round(Math.min(1,E)*127),n[g*4+2]=Math.round(Math.max(-1,Math.min(1,(v(x+.01)-v(x-.01))/.02*A/20))*127))})})}return n}function Cx(i,e){let t=e.n,n=new Int8Array(t*2),s=M=>i.attributes[M].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),d=s("sway"),m=s("glow"),u=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),g=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!g)return n;let x=(M,p)=>e.lo[p]+r[M*3+p]/65535*(e.hi[p]-e.lo[p]),R=M=>l[M*3]<<16|l[M*3+1]<<8|l[M*3+2],y=new Uint8Array(t),h=new Map;for(let M=0;M<t;M++){let p=0;for(let b=1;b<4;b++)c[M*4+b]>c[M*4+p]&&(p=b);let w=y[M]=o[M*4+p],D=x(M,1);if(d[M]||m[M]||l[M*3]>250&&l[M*3+1]<216)continue;let f=R(M),v=h.get(f)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(f,v),w===3&&v.chest++,v.y1=Math.max(v.y1,D),D>.3&&D<.5&&v.shin++,D>.3&&(v.y0=Math.min(v.y0,D)),w>5&&w<9&&(v.x1=Math.max(v.x1,Math.abs(x(M,0))))}let _=[...h.entries()].sort((M,p)=>p[1].chest-M[1].chest)[0];if(!_)return n;let S=_[1],A=M=>M>5&&M<9||M>13&&M<17,T=M=>M===10||M===11||M===18||M===19;for(let M=0;M<t;M++){let p=h.get(R(M)),w=y[M];if(!p||d[M]||m[M])continue;let D=x(M,0),f=x(M,1),v=a[M*3+2]/127,b=R(M)===_[0],E=0,I=0;if(A(w)){let C=Math.max(0,Math.min(1,(Math.abs(D)-.17)/(S.x1-.17)));E=(S.x1>.42?Math.sin(Math.PI*C):C)*g.top,I=D>0?1:-1}else if(b&&w<4)E=(.3+.7*u((1.15-f)/.32))*u((1.34-f)/.1)*(1-u(v*2)*u((f-.95)/.08))*g.top;else if(p.y1>.8&&(!b||S.shin>9)&&(T(w)||w===0)&&f>.03){let C=p.shin>9?.1:p.y0;E=(p.shin>9?.55:.25+.75*u((.8-f)/Math.max(.05,.8-C)))*u((.74-f)/.14)*u((f-.08)/.1)*g.leg,I=.5}n[M*2]=Math.round(Math.min(1,E)*127),n[M*2+1]=Math.round(I*127)}return n}var _h={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function $0(i,e){let t={},n=null;async function s(c,l,d){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let u=new Uint8Array(await m.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let g=new DataView(u.buffer),x=g.getUint32(0,!0),R=JSON.parse(new TextDecoder().decode(u.subarray(4,4+x))),y=4+x;for(let h of R){let _=u.slice(y+h.at,y+h.at+h.bin).buffer,S=0,A=(E,I)=>{let C=new E(_,S,I);return S+=C.byteLength,C},T=new Wt,M=h.n,p=(E,I,C,P)=>T.setAttribute(E,new Et(I,C,P)),w=A(Uint16Array,h.ni);T.setIndex(new Et(w,1)),p("position",A(Uint16Array,M*3),3,!0),p("uv",A(Uint16Array,M*2),2,!0),p("normal",A(Int8Array,M*3),3,!0);let D=A(Int8Array,M*12);["mb","ma","mh","ms"].forEach((E,I)=>{let C=new Int8Array(M*3);for(let P=0;P<M;P++)for(let N=0;N<3;N++)C[P*3+N]=D[P*12+I*3+N];p(E,C,3,!0)}),p("sway",A(Uint8Array,M),1,!0),p("shade",A(Uint8Array,M*3),3,!0),p("line",A(Uint8Array,M*3),3,!0),p("glow",A(Uint8Array,M),1,!0),p("si",A(Uint8Array,M*4),4,!1),p("sw",A(Uint8Array,M*4),4,!0),T.setAttribute("mu",new Et(Rx(T,h),4,!0)),T.setAttribute("fl",new Et(Cx(T,h),2,!0));let f=J0(h,T,Et),v=await createImageBitmap(new Blob([u.slice(y+h.at+h.bin,y+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),b=new Vt(v);b.flipY=!1,b.colorSpace=xn,b.anisotropy=4,b.generateMipmaps=!0,b.minFilter=di,b.needsUpdate=!0,t[l||h.id]={h,g:T,t:b,face:f},n=n||Mx(h.joints),d&&d(Object.keys(t).length/R.length)}return R}let r=await s(i,"",e),a=bh+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,d){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:d}});return new Ct({uniforms:m,vertexShader:a,fragmentShader:o,side:d?Lt:It})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:d,t:m,face:u}=t[c],g=l.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(g,ei,Bi,l.joints,l.h):null,R=Array.from({length:xl*3},()=>new Xe),y=new Float32Array(xl*12),h=Array.from({length:4},()=>new Xe(0,0,0,.112)),_=[new Xe,new Xe],S=(P,N)=>{let G=ei.indexOf(P)*12,W=l.joints[P],q=y,K=O=>q[G+O*4]*W[0]+q[G+O*4+1]*W[1]+q[G+O*4+2]*W[2]+q[G+O*4+3];N.x=K(0),N.y=K(1),N.z=K(2)},A=Object.assign({map:{value:m},uB:{value:R},uLo:{value:new te(...l.lo)},uSz:{value:new te(...l.hi.map((P,N)=>P-l.lo[N]))},uSw:{value:new te},uAt:{value:new te},uGr:{value:0},uWf:{value:0},uLm:{value:new te},uMo:{value:new Xe},uSm:{value:new te},uCm:{value:new te},uCt:{value:new te},uMu:{value:Array.from({length:8},()=>new Xe(0,0,0,0))},uTeam:{value:new te(1,1,1)},uFlu:{value:new Xe(..._h[g]||_h.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Xe},uSoft:{value:l.soft||0},uMir:{value:new te},uLg:{value:h},uFw:{value:new Xe(0,1,0,0)},uFa:{value:new te},uTo:{value:_}},Tx),T=P=>new Ct(Object.assign({uniforms:A},P)),M=new tn,p=new Wt;for(let P in d.attributes)p.setAttribute(P,d.attributes[P]);p.setIndex(d.index),p.setDrawRange(0,l.nl);let w=new Rt(d,T({vertexShader:K0,fragmentShader:Z0,side:It})),D=new Rt(p,T({vertexShader:Sx,fragmentShader:Ax,side:Lt}));for(let P of[w,D])P.frustumCulled=!1,M.add(P);w.renderOrder=1,D.renderOrder=2;let f=new Rt(d,T({vertexShader:K0,fragmentShader:Z0,side:It,defines:{MIR:1},depthWrite:!1,depthFunc:Ds,blending:lo,blendSrc:fo,blendDst:uo,blendSrcAlpha:co,blendDstAlpha:ho}));f.frustumCulled=!1,f.renderOrder=.5,f.visible=!1,M.add(f);let v=new te,b=new te,E=new te,I=null,C=0;return{id:g,G:M,body:w,mir:f,face:u,h:l.h*(x?globalThis.LightPeople.legs(g,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:D,U:A,bone:(P,N)=>{let G=ei.indexOf(P)*12,W=l.joints[P],q=y,K=O=>(q[G+O*4]*W[0]+q[G+O*4+1]*W[1]+q[G+O*4+2]*W[2]+q[G+O*4+3])*l.h;return(N||new te).set(K(0),K(1),K(2)).add(A.uAt.value)},set(P,N,G){let W=G.weight;{let V=_h[g];if(V){let j=Math.min(1,.45*(G.ef||0)+.7*(G.tire||0))*V[4];A.uFlk.value+=(j-A.uFlk.value)*Math.min(1,(G.dt||0)/V[5])}}n(P,{open:!1,br:(G.br||0)-.3+(W&&W.br||0)},y),x&&x(y);for(let V=0;V<xl*3;V++)R[V].fromArray(y,V*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((V,j)=>S(V,h[j])),S("spine",_[0]),S("upperChest",_[1]),A.uAt.value.set(N[0],N[1],N[2]);{let V=G.bb||0,j=G.ex||0;A.uBr.value.set(.009*V,.02*V,.0042*V-.003*j,.0035*V)}if(u?(A.uMo.value.set(1,0,0,0),G.near===!1?u.skip=1:(u.drive({ef:G.ef||0,tire:G.tire||0,mouth:G.mouth,joy:G.smile,grit:G.grit||0,wow:G.wow||0,blink:G.lid===void 0?G.blink:G.lid},u.skip?0:Math.min(.05,G.dt||0)),u.skip=0)):A.uMo.value.set((G.blink||0)*l.mo,(G.mouth||0)*l.mo,(G.smile||0)*l.mo,(G.fight||0)*l.mo),W){A.uSm.value.fromArray(W.hair.out[0]),A.uSw.value.fromArray(W.hair.out[1]),A.uCm.value.fromArray(W.cloth.out[0]),A.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((V,j)=>A.uMu.value[j].fromArray(V)),A.uFw.value.fromArray(W.flow),A.uFa.value.fromArray(W.flap);return}let q=Math.min(.05,G.dt||0),K=P.pel[1];if(I!=null&&q){let V=(K-I)/q;E.set(0,-(V-C)*.012,0),C+=(V-C)*Math.min(1,q*20)}else E.set(0,0,0);I=K,E.y=Math.max(-.12,Math.min(.12,E.y-C*.05));let O=G.wind||[0,0,0];E.x+=O[0],E.y+=O[1],E.z+=O[2],b.addScaledVector(E.sub(v).multiplyScalar(130).addScaledVector(b,-12),q),v.addScaledVector(b,q),v.length()>.6&&v.setLength(.6),A.uSw.value.copy(v),A.uSm.value.copy(v).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(v.x,v.z),A.uSw.value.y-=.12*Math.hypot(v.x,v.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}async function yl(i){let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);let t=new Uint8Array(await e.arrayBuffer());return t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),Lx(t)}function ef(i,e,t,n,s,r,a){let o=0;if(n===1)for(let c=0;c<t;c++){let l=i[e+c];o=o+(l>>1^-(l&1))&255,s[r+c*a]=o}else for(let c=0;c<t;c++){let l=i[e+c]|i[e+t+c]<<8,d=(r+c*a)*2;o=o+(l>>1^-(l&1))&65535,s[d]=o&255,s[d+1]=o>>8}}function Lx(i){let e=new DataView(i.buffer,i.byteOffset);if(e.getUint32(0,!0)!==827019348)return i;let t=e.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(8,8+t))),s=new TextEncoder().encode(JSON.stringify(n.heads)),r=new Uint8Array(4+s.length+i.length-8-t),a=8+t,o=4+s.length;new DataView(r.buffer).setUint32(0,s.length,!0),r.set(s,4),r.set(i.subarray(a),o);for(let c of n.heads){let l=r.subarray(o+c.at,o+c.at+c.bin),d=a+c.at,m=0;ef(i,d,c.ni,2,l,0,1),d+=c.ni*2,m=c.ni*2;for(let[u,g]of n.lay){let x=l.subarray(m,m+c.n*u*g);for(let R=0;R<g;R++)ef(i,d,c.n,u,x,R,g),d+=c.n*u;m+=c.n*u*g}}return r}var Bw=Sn(Wr()),Nw=Sn(tf()),Uw=Sn(nf());var Ix=[[0,"frontM","\u307E\u3086\u306E\u5185\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5185\u304C\u308F\uFF09","\u5FC3\u914D\u3001\u3055\u3073\u3057\u3055","1"],[1,"frontL","\u307E\u3086\u306E\u5916\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u304A\u3069\u308D\u304D","2"],[2,"corr","\u307E\u3086\u3092\u5BC4\u305B\u308B","\u76BA\u7709\u7B4B","\u96C6\u4E2D\u3001\u6012\u308A\u3001\u75DB\u307F","4"],[3,"proc","\u307E\u3086\u306E\u9593\u3092\u4E0B\u3052\u308B","\u9F3B\u6839\u7B4B","\u306B\u3089\u3080","4\u30FB9"],[4,"lev","\u76EE\u3092\u898B\u3072\u3089\u304F","\u4E0A\u307E\u3076\u305F\u3092\u4E0A\u3052\u308B\u7B4B","\u304A\u3069\u308D\u304D\u3001\u6C17\u3065\u304D","5"],[5,"palp","\u307E\u3076\u305F\u306B\u529B\u3092\u5165\u308C\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3076\u305F\uFF09","\u76EE\u3092\u7D30\u3081\u308B","7"],[6,"orb","\u307B\u304A\u3092\u4E0A\u3052\u3066\u76EE\u3092\u7D30\u3081\u308B","\u773C\u8F2A\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u7B11\u3063\u305F\u76EE","6"],[7,"shut","\u76EE\u3092\u3068\u3058\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3070\u305F\u304D\uFF09","\u307E\u3070\u305F\u304D\u3001\u306D\u3080\u3044","43\u30FB45"],[8,"nas","\u9F3B\u306B\u3057\u308F\u3092\u5BC4\u305B\u308B","\u4E0A\u5507\u9F3B\u7FFC\u6319\u7B4B","\u3044\u3084\u306A\u6C17\u6301\u3061","9"],[9,"levL","\u4E0A\u304F\u3061\u3073\u308B\u3092\u4E0A\u3052\u308B","\u4E0A\u5507\u6319\u7B4B","\u6B6F\u3092\u898B\u305B\u308B","10"],[10,"zygm","\u4E0A\u304F\u3061\u3073\u308B\u306E\u6A2A\u3092\u5F15\u304F","\u5C0F\u982C\u9AA8\u7B4B","\u6CE3\u304D\u305D\u3046\u306A\u53E3","11"],[11,"zyg","\u53E3\u306E\u89D2\u3092\u5F15\u304D\u4E0A\u3052\u308B","\u5927\u982C\u9AA8\u7B4B","\u307B\u307B\u3048\u307F","12"],[12,"can","\u53E3\u306E\u89D2\u3060\u3051\u4E0A\u3052\u308B","\u53E3\u89D2\u6319\u7B4B","\u3044\u305F\u305A\u3089\u306A\u53E3","13"],[13,"bucc","\u53E3\u306E\u89D2\u3092\u6A2A\u3078\u304A\u3057\u3053\u3080","\u982C\u7B4B","\u304C\u307E\u3093\u3001\u3048\u304F\u307C","14"],[14,"dep","\u53E3\u306E\u89D2\u3092\u4E0B\u3052\u308B","\u53E3\u89D2\u4E0B\u5236\u7B4B","\u3055\u3073\u3057\u3055","15"],[15,"depL","\u4E0B\u304F\u3061\u3073\u308B\u3092\u4E0B\u3052\u308B","\u4E0B\u5507\u4E0B\u5236\u7B4B","\u4E0B\u306E\u6B6F\u3092\u898B\u305B\u308B","16"],[16,"ment","\u3042\u3054\u306E\u5148\u3092\u304A\u3057\u4E0A\u3052\u308B","\u304A\u3068\u304C\u3044\u7B4B","\u6CE3\u304F\u306E\u3092\u3053\u3089\u3048\u308B","17"],[17,"puck","\u53E3\u3092\u3059\u307C\u3081\u308B","\u53E3\u8F2A\u7B4B\uFF08\u3059\u307C\u3081\u308B\uFF09","\u3059\u306D\u308B\u3001\u8003\u3048\u308B","18"],[18,"ris","\u53E3\u3092\u6A2A\u306B\u5F15\u304F","\u7B11\u7B4B","\u3053\u308F\u3044\u3001\u5BD2\u3044","20"],[19,"press","\u304F\u3061\u3073\u308B\u3092\u7D50\u3076","\u53E3\u8F2A\u7B4B\uFF08\u3057\u3081\u308B\uFF09","\u8A00\u308F\u306A\u3044\u3067\u304A\u304F","23\u30FB24"],[20,"part","\u53E3\u3082\u3068\u3092\u3086\u308B\u3081\u308B","\u53E3\u8F2A\u7B4B\u306E\u529B\u3092\u306C\u304F","\u307B\u3063\u3068\u3059\u308B","25"],[21,"jaw","\u3042\u3054\u3092\u4E0B\u3052\u308B","\u984E\u4E8C\u8179\u7B4B\u306A\u3069","\u53E3\u3092\u3042\u3051\u308B","26\u30FB27"],[22,"mass","\u6B6F\u3092\u304B\u307F\u3057\u3081\u308B","\u54AC\u7B4B","\u529B\u3092\u51FA\u3059","31"],[23,"puff","\u307B\u304A\u3092\u3075\u304F\u3089\u307E\u305B\u308B","\u982C\u7B4B\uFF08\u3075\u304F\u3089\u3080\uFF09","\u3080\u304F\u308C\u308B","34"],[24,"eyeX","\u76EE\u3092\u6A2A\u3078\u52D5\u304B\u3059","\u5916\u76F4\u7B4B\u30FB\u5185\u76F4\u7B4B","\u76EE\u3092\u305D\u3089\u3059","61\u30FB62"],[25,"eyeU","\u76EE\u3092\u4E0A\u3078\u52D5\u304B\u3059","\u4E0A\u76F4\u7B4B","\u601D\u3044\u51FA\u3059","63"],[26,"eyeD","\u76EE\u3092\u4E0B\u3078\u52D5\u304B\u3059","\u4E0B\u76F4\u7B4B","\u3066\u308C\u308B","64"],[27,"pupL","\u77B3\u5B54\u304C\u5927\u304D\u304F\u306A\u308B","\u77B3\u5B54\u6563\u5927\u7B4B","\u597D\u304D\u306A\u7269\u3001\u6697\u3044\u6240\u3001\u3053\u308F\u3044",""],[28,"pupS","\u77B3\u5B54\u304C\u5C0F\u3055\u304F\u306A\u308B","\u77B3\u5B54\u62EC\u7D04\u7B4B","\u307E\u3076\u3057\u3044\u3001\u304A\u3069\u308D\u304D",""],[32,"neckX","\u9996\u3092\u307E\u308F\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B","\u9854\u3092\u305D\u3089\u3059","51\u30FB52"],[33,"neckZ","\u9996\u3092\u304B\u305F\u3080\u3051\u308B","\u659C\u89D2\u7B4B","\u3075\u3057\u304E\u306B\u601D\u3046","55\u30FB56"],[34,"neckD","\u3046\u3064\u3080\u304F","\u9838\u9577\u7B4B","\u843D\u3061\u3053\u3080","54"],[35,"neckU","\u4E0A\u3092\u5411\u304F","\u677F\u72B6\u7B4B","\u307B\u3063\u3068\u3059\u308B","53"],[36,"neckF","\u9996\u3092\u524D\u3078\u51FA\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B\uFF08\u4E21\u304C\u308F\uFF09","\u306E\u305E\u304F","57"],[40,"trap","\u80A9\u3092\u3059\u304F\u3081\u308B","\u50E7\u5E3D\u7B4B\uFF08\u4E0A\uFF09","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[41,"rhom","\u80A9\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u83F1\u5F62\u7B4B\u30FB\u50E7\u5E3D\u7B4B\uFF08\u4E2D\uFF09","\u80F8\u3092\u306F\u308B",""],[42,"pecm","\u80A9\u3092\u524D\u3078\u4E38\u3081\u308B","\u5C0F\u80F8\u7B4B","\u3061\u3062\u3053\u307E\u308B",""],[43,"delF","\u8155\u3092\u524D\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u524D\uFF09","\u624B\u3092\u306E\u3070\u3059",""],[44,"delS","\u8155\u3092\u6A2A\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u6A2A\uFF09","\u5E83\u3052\u308B",""],[45,"delB","\u8155\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u4E09\u89D2\u7B4B\uFF08\u5F8C\u308D\uFF09","\u8D70\u308B\u8155",""],[48,"bic","\u3072\u3058\u3092\u66F2\u3052\u308B","\u4E0A\u8155\u4E8C\u982D\u7B4B","",""],[49,"tri","\u3072\u3058\u3092\u306E\u3070\u3059","\u4E0A\u8155\u4E09\u982D\u7B4B","",""],[50,"fore","\u624B\u9996\u3092\u66F2\u3052\u308B","\u524D\u8155\u306E\u7B4B","",""],[51,"grip","\u624B\u3092\u306B\u304E\u308B","\u6307\u3092\u66F2\u3052\u308B\u7B4B","\u304C\u307E\u3093",""],[52,"spread","\u624B\u3092\u3072\u3089\u304F","\u6307\u3092\u306E\u3070\u3059\u7B4B","\u304A\u3069\u308D\u304D",""],[56,"back","\u80CC\u3059\u3058\u3092\u306E\u3070\u3059","\u810A\u67F1\u8D77\u7ACB\u7B4B","",""],[57,"abs","\u80CC\u4E2D\u3092\u4E38\u3081\u308B","\u8179\u76F4\u7B4B","",""],[58,"obl","\u4F53\u3092\u3072\u306D\u308B","\u8179\u659C\u7B4B","",""],[60,"dia","\u606F\u3092\u5438\u3046","\u6A2A\u9694\u819C","\u606F",""],[61,"rib","\u80F8\u3067\u5927\u304D\u304F\u606F\u3092\u3059\u308B","\u808B\u9593\u7B4B","\u606F\u304C\u4E0A\u304C\u308B",""],[62,"out","\u606F\u3092\u306F\u304F","\u8179\u6A2A\u7B4B","\u305F\u3081\u606F",""],[64,"glut","\u3057\u308A","\u5927\u81C0\u7B4B","",""],[65,"quad","\u524D\u3082\u3082","\u5927\u817F\u56DB\u982D\u7B4B","",""],[66,"ham","\u3082\u3082\u88CF","\u30CF\u30E0\u30B9\u30C8\u30EA\u30F3\u30B0\u30B9","",""],[67,"calf","\u3075\u304F\u3089\u306F\u304E","\u4E0B\u817F\u4E09\u982D\u7B4B","",""],[68,"shin","\u3059\u306D","\u524D\u811B\u9AA8\u7B4B","",""],[69,"psoas","\u8170\u306E\u524D","\u8178\u8170\u7B4B","",""],[72,"blush","\u307B\u304A\u304C\u8D64\u304F\u306A\u308B","\u8840\u306E\u3081\u3050\u308A","\u3066\u308C\u308B",""],[73,"shake","\u3075\u308B\u3048\u308B","","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[75,"glint","\u76EE\u306E\u5149\u304C\u3075\u3048\u308B","","\u3046\u308C\u3057\u3044\u3001\u5E0C\u671B",""],[76,"dull","\u76EE\u306E\u5149\u304C\u3078\u308B","","\u3064\u304B\u308C\u305F\u3001\u5FC3\u304C\u306F\u306A\u308C\u308B",""],[74,"tear","\u306A\u307F\u3060\u304C\u51FA\u308B","\u6D99\u817A","0.5\u307E\u3067\u306F\u76EE\u306B\u305F\u307E\u308A\u3001\u305D\u306E\u5148\u306F\u3001\u307B\u304A\u3092\u6D41\u308C\u308B",""]],Mh=Ix.map(([i,e,t,n,s,r])=>({no:i,id:e,name:t,muscle:n,use:s,au:r})),qs=80,sf=32,Ke=Object.fromEntries(Mh.map(i=>[i.id,i.no]));var ss=()=>({L:new Float32Array(qs),R:new Float32Array(qs)});var Ft=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),an=(i,e,t)=>(t=Ft((t-i)/(e-i)),t*t*(3-2*t)),ht=(i,e)=>Math.exp(-i*i/(2*e*e)),Ni=.001,wl=1.38627,Sl=-.02471,Xr=64,Al=.03,Qe=Object.fromEntries(Object.entries(Ke).filter(([,i])=>i<sf)),qr=[Qe.frontM,Qe.frontL,Qe.corr,Qe.proc,Qe.palp,Qe.orb,Qe.nas,Qe.levL,Qe.zygm,Qe.zyg,Qe.can,Qe.bucc,Qe.dep,Qe.depL,Qe.ment,Qe.puck,Qe.ris,Qe.press,Qe.part,Qe.jaw,Qe.mass,Qe.puff],vi=qr.length;function Px(i){let{ex:e,ey:t,ew:n,eh:s,bi:r,bo:a,by:o,mx:c,my:l}=i,d=a-r,m=(h,_)=>_===2?1:ht(h-o,.01),u=h=>1-an(r+d*.12,r+d*.78,h),g=h=>an(r+d*.25,r+d*.8,h)*(1-an(a,a+.012,h)*.5),x=(h,_,S=.0085)=>ht(h-c,S)*ht(_-l,S),R=(h,_)=>(1-an(c*.9,c*1.9,h))*ht(_-l,.008),y=(h,_)=>ht(h-e,n*.8)*ht(_-(t-s),.006);return{frontM:(h,_,S)=>[0,8.8*m(_,S)*u(h),0],frontL:(h,_,S)=>[0,6.4*m(_,S)*g(h)+2.2*m(_,S)*u(h)*(S===2?1:.6),0],corr:(h,_,S)=>[-4.6*m(_,S)*u(h)*an(.002,.014,h),-6.3*m(_,S)*u(h)+1*m(_,S)*g(h),.7*ht(h-.01,.006)*ht(_-o+.004,.007)],proc:(h,_,S)=>[0,-3.4*m(_,S)*u(h)-1.6*ht(h,.01)*ht(_-o+.01,.007),.5*ht(h,.006)*ht(_-t-.01,.006)],palp:(h,_,S)=>[0,S===2?-.6:3.6*y(h,_),0],orb:(h,_,S)=>{let A=ht(h-e-.002,.019)*ht(_-(t-s-.012),.01);return S===2?[0,-.9,0]:[-.5*A,5.2*y(h,_)+3.4*A,1.9*A]},nas:(h,_,S)=>[0,(S===2?-1.8*u(h):0)+3*ht(h-.01,.007)*ht(_-1.407,.01)+2.4*ht(h-c*.6,.007)*ht(_-l-.004,.005),.8*ht(h-.008,.005)*ht(_-1.425,.008)],levL:(h,_,S,A)=>[A[0]*.4,A[1]*.95+1.4*ht(h-.016,.009)*ht(_-l-.012,.008),A[2]*.6],zygm:(h,_)=>[1.6*x(h,_,.007),2.6*ht(h-c*.75,.006)*ht(_-l-.002,.006),0],zyg:(h,_)=>{let S=ht(h-c,.0072+.18*c)*ht(_-l,.0085),A=ht(h-.034,.013)*ht(_-1.402,.011);return[5.6*S+.8*A,5.2*S-.3*ht(h,c*.55)*ht(_-l,.007)+2.6*A,-.6*S+1.5*A]},can:(h,_)=>{let S=x(h,_,.0065);return[.6*S,4.8*S,0]},bucc:(h,_)=>{let S=x(h,_,.0065);return[2.6*S,.3*S,-1.6*S]},dep:(h,_)=>{let S=x(h,_,.008);return[1*S,-5.8*S+1*ht(h,c*.55)*ht(_-l,.007),0]},depL:(h,_,S,A,T)=>[T[0]*.3,T[1]*.45,T[2]*.45],ment:(h,_)=>[0,2.8*ht(h,.013)*ht(_-l+.012,.008)+1.9*ht(h,c*.6)*ht(_-l+.001,.0045),1*ht(h,.01)*ht(_-l+.012,.007)],puck:(h,_)=>{let S=R(h,_);return[-h*1e3*.42*S,-(_-l)*1e3*.1*S,3*S]},ris:(h,_)=>{let S=x(h,_,.0085);return[5.4*S,-.4*S,-.8*S]},press:(h,_)=>{let S=R(h,_);return[-h*1e3*.05*S,-(_-l)*1e3*.42*S,-1*S]},part:(h,_,S,A,T)=>[0,A[1]*.26+T[1]*.2,T[2]*.2],jaw:(h,_,S,A,T)=>{let M=an(l-.004,l-.028,_)*(1-an(.04,.068,h));return[T[0]*.35+A[0]*.2,Math.min(T[1]*1.12,-7*M)+A[1]*.22,T[2]*.95-.9*M]},mass:(h,_)=>{let S=ht(h-.052,.01)*ht(_-l-.004,.013),A=R(h,_);return[1.1*S,-(_-l)*1e3*.25*A,.6*S]},puff:(h,_)=>{let S=ht(h-.036,.018)*ht(_-l-.007,.017);return[3.4*S,.4*S,3*S]}}}var Tl=(i,e,t,n,s)=>Math.abs(i.getX(e)*255-t)+Math.abs(i.getY(e)*255-n)+Math.abs(i.getZ(e)*255-s)<9,Yr=(i,e,t,n)=>i.includes(e)?i.replaceAll(e,t):(console.warn("muscle/skin.js: \u898B\u3064\u304B\u3089\u306A\u3044\u6240",n),i);function rf(i){let e=[];i.root.traverse(ie=>{ie.isMesh&&ie.geometry.attributes.mb&&/uniform vec4 uMo/.test(ie.material.vertexShader||"")&&e.push(ie)});let t=e.find(ie=>/vec3 mime\(\)/.test(ie.material.vertexShader)&&!ie.material.transparent),n=t&&t.material.uniforms;if(!n||!n.uHead)return null;let s=n.uHead.value,r=n.uLo.value,a=n.uSz.value,o=n.uAtF.value,c=t.geometry.attributes,l=[],d=new Map,m=(ie,Te)=>{let U=ie.position.array,de=Te*3;return`${U[de]},${U[de+1]},${U[de+2]},${ie.glow.array[Te]},${ie.shade.array[de+1]}`},u=(ie,Te)=>{if(Math.round(ie.si.getX(Te))!==5||ie.sway.getX(Te)>.004)return-1;let U=Tl(ie.shade,Te,240,176,164)?0:Tl(ie.shade,Te,255,255,255)?1:Tl(ie.shade,Te,220,211,220)?3:Tl(ie.shade,Te,200,154,154)?4:-1;if(U<0)return-1;let de=(r.z+ie.position.getZ(Te)*a.z-Sl)/s+Sl,Fe=(r.y+ie.position.getY(Te)*a.y-wl)/s+wl;return de<-.045||Fe<1.335?-1:U===1&&Fe>1.468?2:U},g=ie=>{let Te=ie.position.count,U=new Float32Array(Te).fill(-1);for(let de=0;de<Te;de++){let Fe=u(ie,de);if(Fe<0)continue;let Ne=m(ie,de),Se=d.get(Ne);if(Se===void 0){Se=l.length,d.set(Ne,Se);let st=Ye=>[Ye.getX(de)*Al/s,Ye.getY(de)*Al/s,Ye.getZ(de)*Al/s];l.push({k:Fe,x:(r.x+ie.position.getX(de)*a.x)/s,y:(r.y+ie.position.getY(de)*a.y-wl)/s+wl,z:(r.z+ie.position.getZ(de)*a.z-Sl)/s+Sl,b:st(ie.mb),a:st(ie.ma),nz:ie.normal.getZ(de)})}U[de]=Se}return U},x=new Map;for(let ie of e)x.has(ie.geometry)||x.set(ie.geometry,g(ie.geometry.attributes));for(let[ie,Te]of x)ie.setAttribute("fid",new Et(Te,1));let R=(ie,Te=()=>!0)=>l.filter(U=>U.k===ie&&U.x>.004&&Te(U)),y=(ie,Te)=>[Math.min(...ie.map(U=>U[Te])),Math.max(...ie.map(U=>U[Te]))],h=R(3),_=R(2),[S,A]=y(h,"x"),[T,M]=y(h,"y"),[p,w]=y(_,"x"),D=_.filter(ie=>ie.x<p+(w-p)*.7),f=R(0,ie=>Math.abs(ie.y-o.x)<.006&&Math.abs(ie.a[1])<.0022&&ie.a[0]>.0018),v=f.length?f.reduce((ie,Te)=>ie+Te.x,0)/f.length:.015,b={ex:(S+A)/2,ew:(A-S)/2,ey:(T+M)/2,eh:(M-T)/2,bi:p,bo:w,by:D.reduce((ie,Te)=>ie+Te.y,0)/D.length,mx:v,my:o.x+6e-4},E=Px(b),I=l.filter(ie=>ie.k===0&&ie.z>-.02&&ie.nz>.15),C=(ie,Te)=>{let U=0,de=0;for(let Fe of I){let Ne=(Fe.x-ie)**2+(Fe.y-Te)**2+9e-6,Se=1/(Ne*Ne);U+=Se*Fe.z,de+=Se}return U/de},P=.005,N=l.length,G=new Float32Array(N*vi*3),W=new Float32Array(N),q=new Uint8Array(N),K=new Float32Array(N*3),O=new Float32Array(N*3),F=new Float32Array(N),z=(n.uSeam.value.x||b.ey-.0116)-.0024;l.forEach((ie,Te)=>{let U=Math.abs(ie.x),de=ie.x<0?-1:1,Fe=an(-.045,-.005,ie.z),Ne=ie.k===0||ie.k===4;q[Te]=de<0?1:0,W[Te]=.5*(1-an(0,.004,U));let Se=Ne&&ie.a[1]>0?ie.a.map((oe,Ce)=>oe*(Ce?1:de)/Ni):[0,0,0],st=Ne&&ie.a[1]<0?ie.a.map((oe,Ce)=>oe*(Ce?1:de)/Ni):[0,0,0];if(Ne&&Math.abs(ie.a[1])<.0022)for(let oe=0;oe<3;oe++)st[oe]=ie.a[oe]*(oe?1:de)/Ni;let Ye=0,ze=0;ie.z>.005&&ie.k!==3&&(Ye=Ft((C(U+P,ie.y)-C(U-P,ie.y))/(2*P),-1.4,1.4),ze=Ft((C(U,ie.y+P)-C(U,ie.y-P))/(2*P),-1.2,1.2)),qr.forEach((oe,Ce)=>{if(ie.k===3)return;let Me=Object.keys(Qe).find(ce=>Qe[ce]===oe);if(ie.k===1&&Me!=="palp"&&Me!=="orb")return;let $=E[Me](U,ie.y,ie.k,Se,st),re=(Te*vi+Ce)*3,ne=ie.k!==4&&!["jaw","depL","levL","part"].includes(Me);G[re]=$[0]*Ni*Fe,G[re+1]=$[1]*Ni*Fe,G[re+2]=($[2]*Ni+(ne?Ye*$[0]*Ni+ze*$[1]*Ni:0))*Fe});let H=ie.b[1]<=0?K:O;for(let oe=0;oe<3;oe++)H[Te*3+oe]=ie.b[oe];let L=(U-b.ex)/b.ew;F[Te]=ie.k===0||ie.k===1?Math.max(0,1-L*L*.9)*(ie.b[1]<-.001?Ft(-ie.b[1]/.012):ie.k===1?1:ie.y<z+.006?an(z-.014,z-.001,ie.y):0):0});let V=Math.ceil(N/Xr),j=new Float32Array(Xr*V*4),Q=new Ei(j,Xr,V,vn,sn);Q.magFilter=Q.minFilter=At,Q.needsUpdate=!0;let Z={uFmT:{value:Q},uFmLid:{value:0},uFmArc:{value:new it},uFmGap:{value:new te},uFmFur:{value:new Xe},uFmSm:{value:new Xe},uFmTear:{value:new te},uFmIris:{value:new te},uFmSee:{value:0},uFmHeat:{value:new lt("#ff5a3c")}},k=`attribute float fid;uniform highp sampler2D uFmT;uniform float uFmLid;vec4 mus4(){if(fid<0.)return vec4(0.);int i=int(fid+.5);return texelFetch(uFmT,ivec2(i%${Xr},i/${Xr}),0);}
`,he="(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)",ae="(uLo.x+position.x*uSz.x<0.?uFmLid:uMo.x)";for(let ie of e){let Te=ie.material,U=Te.vertexShader,de=Te.fragmentShader,Fe=/vec3 mime\(\)/.test(U),Ne=ie===t||Fe&&ie.material.transparent;if(U=Yr(U,he,"mus4().xyz","\u9854\u306E\u70B9"),Fe&&(U=U.replace(/vec3 mime\(\)\{/,`vec3 mime(){return vec3(0.);}
vec3 mimeOld(){`),U=Yr(U,"smoothstep(.021,.029,uMo.x)",`smoothstep(.021,.029,${ae})`,"\u76EE\u306E\u7389"),U=U.replace(/float k=max\(uMo\.z,uMo\.y\)\/\.03/,"float k=uFmGap.y").replace(/vMo=vec3\(o\.x,k,[^;]*;/,"vMo=vec3(o.x,k,o.y-uFmGap.x+x2*uFmGap.z);"),U="uniform vec3 uFmGap;varying float vHot;"+U.replace(/void main\(\)\{/,"void main(){vHot=mus4().w;")),Te.vertexShader=k+U,Ne){de=Yr(de,"vec3 b=t.rgb,","vec3 b=vGw>.1&&vGw<.14?wet(iris(t.rgb)):vGw>.04&&vGw<.055?wet(t.rgb):t.rgb,","\u77B3"),de=de.replace(/void main\(\)\{/,Fx(b)+"void main(){"),de=de.replace(/void main\(\)\{/,`float lidM(){return vH.x<0.?uFmLid:uMo.x;}
void main(){`);let Se=de.indexOf("void main(){");de=de.slice(0,Se)+de.slice(Se).replaceAll("uMo.x","lidM()"),de=Yr(de,"lidM()/.03)+.0010)discard","lidM()/.03)+.0010+(vH.x<0.?uFmArc.y:uFmArc.x)*max(0.,1.-u*u*.9))discard","\u307E\u3076\u305F\u306E\u7DDA"),de=Yr(de,"vec2 q=vec2(a-uChkS.x",Dx(b)+"vec2 q=vec2(a-uChkS.x","\u3057\u308F"),de="uniform float uFmLid,uFmSee;uniform vec2 uFmArc;uniform vec4 uFmFur,uFmSm;uniform vec3 uFmHeat,uFmTear,uFmIris;varying float vHot;"+de,de=de.replace(/gl_FragColor=vec4\(fogged\(clamp\(c,0\.,1\.\),vP\),1\.\);/,"if(uFmSee>.01&&eye<.5)c=mix(c,mix(c*uFmHeat*1.25,uFmHeat,.35),uFmSee*.62*smoothstep(.04,1.,vHot));$&")}else{let Se=de.indexOf("void main(){");de=de.slice(0,Se).replace("uniform vec4 uMo;","uniform vec4 uMo;uniform float uFmLid;")+de.slice(Se).replaceAll("uMo.x","(vH.x<0.?uFmLid:uMo.x)")}Te.fragmentShader=de,Object.assign(Te.uniforms,Z),Te.needsUpdate=!0}let Y=ie=>{let Te=0,U=9;return l.forEach((de,Fe)=>{if(de.k!==4&&de.k!==0||de.a[1]<.003||Math.abs(de.y-le)>.012||de.z<.055)return;let Ne=de.y-le+Math.max(0,Math.abs(de.x-ie)-.0012)*6;Ne<U&&(U=Ne,Te=Fe)}),Te},le=o.x,J=Y(0),se=Y(v*.68),xe=new Float32Array(vi*2),we=qr.map(ie=>(ie===Qe.jaw||ie===Qe.part,1)),ge=[0,0],De={marks:b,points:N,V:Z,move(ie,Te={}){let U=Ft(Te.blink||0),de=Math.max(ie.L[Qe.jaw],ie.R[Qe.jaw]),Fe=[0,0],Ne=[0,0],Se=[0,0];qr.forEach((re,ne)=>{xe[ne]=ie.L[re]*we[ne],xe[ne+vi]=ie.R[re]*we[ne]});for(let re=0;re<2;re++){let ne=re?ie.R:ie.L,ce=ne[Qe.orb],Ae=Ft(ne[Qe.shut]+.3*ce+.17*ne[Qe.palp]+.1*ne[Qe.nas]+.1*ne[Qe.corr]-.12*ne[Qe.lev]),Ie=Ae+(1-Ae)*an(.64,.8,Ae),X=Ft(Math.max(Ie,U+Ie*(1-U)),0,1);ge[re]=X,Ne[re]=X-.14*ne[Qe.lev]*(1-X)*(1-.6*ce),Se[re]=X,Fe[re]=ce*an(.35,1,X)*.0125*an(.3,.9,ce)}let st=1-.85*Ft(de*2.2);for(let re of[Qe.press,Qe.ment,Qe.puff]){let ne=qr.indexOf(re);xe[ne]*=st,xe[ne+vi]*=st}for(let re=0;re<N;re++){let ne=q[re],ce=ne*vi,Ae=vi-ce,Ie=W[re],X=re*4,me=0,ye=0,_e=0,Ee=0;for(let He=0;He<vi;He++){let Ue=xe[ce+He],We=xe[Ae+He];if(Ue<.003&&We<.003)continue;let at=(re*vi+He)*3,Pt=Ue*(1-Ie)+We*Ie,mt=Ue*(1-Ie)-We*Ie,Gn=G[at],ni=G[at+1],ii=G[at+2];me+=Gn*mt,ye+=ni*Pt,_e+=ii*Pt,Ee+=(Math.abs(Gn)+Math.abs(ni)+Math.abs(ii))*Pt}ne&&(me=-me);let be=Ne[ne],Be=Se[ne],ue=re*3;me+=K[ue]*be+O[ue]*Be,ye+=K[ue+1]*be+O[ue+1]*Be+F[re]*Fe[ne],_e+=K[ue+2]*be+O[ue+2]*Be;let Ze=Te.see?Ee+Math.abs(K[ue+1])*Math.abs(Ne[ne]-U):0;j[X]=me*s,j[X+1]=ye*s,j[X+2]=_e*s,j[X+3]=Ze/.005}Q.needsUpdate=!0;let Ye=Math.max(ie.L[Qe.levL],ie.R[Qe.levL]),ze=Math.max(ie.L[Qe.part],ie.R[Qe.part]),H=Ft(de*1.1+Ye*.8+ze*.5+.5*Math.max(ie.L[Qe.depL],ie.R[Qe.depL]));n.uMo.value.set(ge[0]*.03,0,0,0),Z.uFmLid.value=ge[1]*.03,Z.uFmArc.value.set(Fe[0],Fe[1]);let L=l[J].y+j[J*4+1]/s,oe=l[se].y+j[se*4+1]/s,Ce=l[J].x,Me=l[se].x+j[se*4]/s,$=Ft((L-oe)/Math.max(2e-5,Me*Me-Ce*Ce),-40,40);Z.uFmGap.value.set(L-.0026*H+$*Ce*Ce,H,$),n.uOpen.value=an(.06,.26,H),n.uFace.value.set(0,0,0,0),Z.uFmFur.value.set(Ft((ie.L[Qe.corr]+ie.R[Qe.corr])/2),Ft((ie.L[Qe.nas]+ie.R[Qe.nas])/2),Ft((ie.L[Qe.ment]+ie.R[Qe.ment])/2)*st,0),Z.uFmSm.value.set(Ft(.7*ie.L[Qe.zyg]+.6*ie.L[Qe.levL]+.5*ie.L[Qe.bucc]),Ft(.7*ie.R[Qe.zyg]+.6*ie.R[Qe.levL]+.5*ie.R[Qe.bucc]),Ft(ie.L[Qe.orb]),Ft(ie.R[Qe.orb])),Z.uFmIris.value.set(Ft(Math.max(ie.L[Ke.pupL],ie.R[Ke.pupL])-Math.max(ie.L[Ke.pupS],ie.R[Ke.pupS]),-1,1),ie.L[Ke.glint],ie.L[Ke.dull]),Z.uFmTear.value.set(ie.L[Ke.tear],ie.R[Ke.tear],Te.t||0),Z.uFmSee.value=Te.see||0}},Le=0,Re=n.uMark.value.z;return De.iris=Z.uFmIris.value,De.follow=(ie,Te={})=>{let U=n.uGaze.value,{L:de,R:Fe}=ie,Ne=de[Qe.eyeX]-Fe[Qe.eyeX],Se=(de[Qe.eyeU]+Fe[Qe.eyeU])/2-(de[Qe.eyeD]+Fe[Qe.eyeD])/2;U.x=Ft(U.x/.0046+Ne,-1,1)*.0046,U.y=Ft(U.y/.003+Se,-1,1)*.003,De.move(ie,{...Te,blink:Math.max(Te.blink||0,n.uMo.value.x/Al)}),U.z=-.007*Ft(Math.max(ge[0],ge[1])*2-1),n.uMark.value.z!==Le&&(Re=n.uMark.value.z),Le=n.uMark.value.z=Re+.55*Math.max(de[Ke.blush],Fe[Ke.blush])},De}var Dx=i=>`{float z0=0.;vec2 g=vec2(a-.0062-(y-${(i.by-.004).toFixed(4)})*.16,y-${(i.by-.003).toFixed(4)});z0+=uFmFur.x*uFmFur.x*.75*gs(g.x,.00085)*smoothstep(.0085,.0035,abs(g.y));z0+=uFmFur.y*.5*gs(y-1.4440-a*.25,.0009)*smoothstep(.009,.004,a);z0+=uFmFur.y*.35*gs(y-1.4395-a*.25,.0009)*smoothstep(.008,.004,a);
float sm=x>0.?uFmSm.x:uFmSm.y,ob=x>0.?uFmSm.z:uFmSm.w,t=(1.4035-y)/.020,nx=.0165+.0100*t+.0035*t*t+.002*sm;z0+=sm*sm*.13*gs(a-nx,.0013)*smoothstep(-.05,.25,t)*smoothstep(1.05,.6,t);
float ue=(a-${i.ex.toFixed(4)})/${(i.ew*.8).toFixed(4)};z0+=ob*.24*(1.-.7*clamp(lidM()/.03,0.,1.))*gs(y-(${(i.ey-i.eh-.0045).toFixed(4)}+ob*.0035+ue*ue*.004),.0010)*smoothstep(1.,.5,abs(ue));z0+=uFmFur.z*uFmFur.z*.40*gs(y-(${(i.my-.0098).toFixed(4)}-x*x*14.),.0011)*smoothstep(.0085,.004,a);
b*=mix(vec3(1.),vec3(.80,.55,.52),clamp(z0,0.,.85));
float tr=x>0.?uFmTear.x:uFmTear.y;if(tr>.02){float lo=${(i.ey-i.eh-.0016).toFixed(4)}+ob*.002+ue*ue*.0035,run=clamp(tr*2.-1.,0.,1.),tx=a-${(i.ex+.004).toFixed(4)}+(y-lo)*.10+.0006*sin(y*420.),ph=fract(uFmTear.z*.55+(x>0.?0.:.43)),dy=lo-.004-ph*.047,wl=.0007+.0003*sin(y*700.);
float st=run*smoothstep(wl+.0004,wl-.0002,abs(tx))*step(y,lo)*smoothstep(lo-.052*run-.004,lo-.052*run,y),q=length(vec2(tx,(y-dy)*(y>dy?.55:1.))),dr=run*smoothstep(.0023,.0018,q)*smoothstep(1.,.85,ph);
b=mix(b,vec3(.90,.96,1.),max(st*.62,dr*.88));b=mix(b,vec3(1.),dr*smoothstep(.0009,.0005,length(vec2(tx+.0006,y-dy-.0007))));}}`,Fx=i=>`vec3 wet(vec3 b){float u=(abs(vH.x)-${i.ex.toFixed(4)})/${i.ew.toFixed(4)},lo=${(i.ey-.014).toFixed(4)}+u*u*.0060,tr=clamp(max(uFmTear.x,uFmTear.y)*2.,0.,1.);b=mix(b,vec3(1.,.80,.78),tr*.45*smoothstep(lo+.008,lo,vH.y));return mix(b,vec3(1.15),tr*smoothstep(.0017,.0007,abs(vH.y-lo-.0010-.0003*sin(uFmTear.z*3.+vH.x*300.))));}
vec3 iris(vec3 o){vec2 s=vec2(.0128,.0138),e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/s;float r=length(e),R=.39*(1.+uFmIris.x*(uFmIris.x>0.?.62:.52)),k=r<R?.39/R:(.39+(r-R)*(1.-.39)/(1.-R))/max(r,.001);vec2 d=e*(min(k,3.)-1.)*s*vec2(vH.x<0.?-1.:1.,1.),hx=dFdx(vH.xy),hy=dFdy(vH.xy);float de=hx.x*hy.y-hx.y*hy.x,te=max(uFmTear.x,uFmTear.y);
vec3 b=o;if(r<1.&&abs(uFmIris.x)>.01&&abs(de)>1e-14){vec2 q=vec2(d.x*hy.y-d.y*hy.x,hx.x*d.y-hx.y*d.x)/de;b=texture2D(map,vU+q.x*dFdx(vU)+q.y*dFdy(vU)).rgb;float w=smoothstep(.70,.85,min(o.r,min(o.g,o.b))),w2=smoothstep(.70,.85,min(b.r,min(b.g,b.b)));b=mix(b,o,max(w,w2));if(w2>w)b=mix(b,o,.6);}
float lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.55,.85,min(b.r,min(b.g,b.b)));b=mix(b,vec3(.30,.24,.25)+b*.12,uFmIris.z*wh*.85);b=mix(b,vec3(lu)*.72,uFmIris.z*.45);
vec2 p=vec2(vH.x<0.?-e.x:e.x,e.y);float g=max(uFmIris.y,te*.8),wv=te*.05*sin(uFmTear.z*7.+p.x*9.);b+=g*vec3(.34,.27,.20)*smoothstep(.95,.55,r)*smoothstep(.05,-.75,e.y+wv);
float sp=smoothstep(.17,.12,length((p-vec2(-.42,-.42+wv))*vec2(1.,1.15)))+smoothstep(.10,.06,length(p-vec2(.10,-.62-wv)));b=mix(b,vec3(1.),clamp(sp,0.,1.)*g);return b;}
`;var wh={calm:{name:"\u3075\u3064\u3046",use:"\u529B\u3092\u629C\u3044\u305F\u9854",a:{}},smile:{name:"\u307B\u307B\u3048\u3080",use:"\u3046\u308C\u3057\u3044\u6642\u306E\u3001\u9759\u304B\u306A\u7B11\u3044",a:{orb:.5,zyg:.7,frontL:.15,part:.1,glint:.3},t:{zyg:.1},hold:2.4},laugh:{name:"\u7B11\u3046",use:"\u58F0\u3092\u51FA\u3057\u3066\u7B11\u3046",a:{orb:1,shut:.75,zyg:1,jaw:.75,levL:.45,frontL:.45,neckU:.25,trap:.2,rib:.6,glint:.3},t:{zyg:.05,jaw:.12,shut:.22,neckU:.2},hold:2.2,shake:.1},polite:{name:"\u4F5C\u308A\u7B11\u3044",use:"\u76EE\u304C\u7B11\u3063\u3066\u3044\u306A\u3044",a:{zyg:.72,ris:.22,bucc:.12,lev:.05,dull:.45},on:.7,off:.4,hold:3.6},relief:{name:"\u307B\u3063\u3068\u3059\u308B",use:"\u529B\u304C\u629C\u3051\u308B",a:{frontM:.42,shut:.55,orb:.35,zyg:.42,part:.55,neckU:.2,out:.9,pupL:.2},t:{shut:.1,zyg:.45,part:.25},on:1.5,hold:2.4},shy:{name:"\u3066\u308C\u308B",use:"\u76EE\u3092\u305D\u3089\u3057\u3066\u304B\u3089\u3001\u7B11\u3044\u3092\u304A\u3055\u3048\u308B",a:{eyeD:.75,eyeX:[.7,0],orb:.4,zyg:.62,press:.45,ment:.2,frontM:.35,neckD:.5,neckX:[.55,0],blush:1,pupL:.4,glint:.4},t:{eyeD:0,eyeX:0,press:.55,zyg:.95,orb:.95,neckX:1.1,neckD:.9,blush:.6},hold:3.2},startle:{name:"\u304A\u3069\u308D\u304F",use:"\u3073\u3063\u304F\u308A\u3057\u305F\u6642",a:{frontM:.95,frontL:1,lev:1,jaw:.72,part:.4,neckU:.12,trap:.25,dia:.8,pupS:.75},t:{jaw:.08},on:.4,hold:1},joy:{name:"\u3046\u308C\u3057\u304F\u3066\u304A\u3069\u308D\u304F",use:"\u304A\u304F\u308A\u7269\u3092\u3082\u3089\u3063\u305F\u6642",a:{frontM:.7,frontL:.95,lev:.65,orb:.38,zyg:.95,jaw:.6,levL:.35,dia:.6,blush:.4,pupL:.6,glint:1},t:{orb:.35,zyg:.22,jaw:.15},on:.6,hold:2},sad:{name:"\u3055\u3073\u3057\u3044",use:"\u5225\u308C\u306E\u3042\u3068",a:{frontM:1,corr:.5,shut:.24,dep:1,ment:.45,eyeD:.5,neckD:.45,pecm:.3,dull:.5},t:{dep:.3,neckD:.5},on:1.3,hold:3.2},tears:{name:"\u306A\u307F\u3060\u3092\u3053\u3089\u3048\u308B",use:"\u304F\u3061\u3073\u308B\u3092\u7D50\u3093\u3067\u3001\u304C\u307E\u3093\u3059\u308B",a:{frontM:1,corr:.75,palp:.55,dep:.65,ment:.95,press:.65,zygm:.3,neckD:.2,trap:.25,tear:.5},t:{ment:.25,press:.35,tear:.5},shake:.12,hold:3},cry:{name:"\u6CE3\u304F",use:"\u3053\u3089\u3048\u304D\u308C\u306A\u304F\u306A\u3063\u305F\u6642",a:{frontM:1,corr:.8,palp:.6,shut:.25,dep:.8,ment:.6,zygm:.6,ris:.35,jaw:.22,part:.4,neckD:.35,trap:.4,rib:.7,blush:.5,tear:1,glint:.3},t:{jaw:.4,part:.4,tear:.7},shake:.14,hold:4},worry:{name:"\u5FC3\u914D\u3059\u308B",use:"\u3060\u3044\u3058\u3087\u3046\u3076\u304B\u306A",a:{frontM:.85,corr:.55,lev:.2,part:.35,bucc:.2,neckF:.3,neckZ:[.25,0]},hold:2.6},fear:{name:"\u3053\u308F\u3044",use:"\u6025\u306B\u6697\u304F\u306A\u3063\u305F\u6642",a:{frontM:.9,frontL:.55,corr:.6,lev:.95,ris:.75,part:.5,jaw:.12,trap:.7,dia:.7,neckU:.1,pupS:.6,dull:.3},t:{ris:.15},on:.5,shake:.1,hold:2},angry:{name:"\u6012\u308B",use:"\u304C\u307E\u3093\u3067\u304D\u306A\u3044\u6642",a:{corr:1,proc:.85,lev:.15,palp:.75,press:.6,dep:.9,mass:.6,nas:.15,neckD:.12,pupS:.45},t:{press:.15},hold:2.6},sulk:{name:"\u3080\u304F\u308C\u308B",use:"\u3059\u306D\u3066\u3001\u6A2A\u3092\u5411\u304F",a:{corr:.55,frontL:.15,palp:.35,puck:.6,ment:.45,puff:.8,eyeX:[0,.9],neckX:[0,.35]},t:{puff:.3,puck:.2,eyeX:.1},hold:3},yuck:{name:"\u3044\u3084\u304C\u308B",use:"\u306B\u304C\u3044\u7269\u3092\u98DF\u3079\u305F\u6642",a:{nas:1,corr:.65,palp:.7,levL:.42,dep:.45,ment:.3,neckU:.12,neckX:[.2,0]},on:.7,hold:1.8},pain:{name:"\u75DB\u3044",use:"\u8DB3\u3092\u3072\u306D\u3063\u305F\u6642",a:{corr:.95,orb:.7,palp:.8,shut:.55,nas:.6,levL:.45,ris:.55,mass:.6,trap:.4},on:.5,hold:1.6},glare:{name:"\u307E\u3076\u3057\u3044",use:"\u65E5\u3056\u3057\u306B\u76EE\u3092\u7D30\u3081\u308B",a:{corr:.55,palp:.95,orb:.55,nas:.25,levL:.12,neckD:.2,pupS:.9},on:.5,hold:2.4},tired:{name:"\u3064\u304B\u308C\u305F",use:"\u9577\u304F\u8D70\u3063\u305F\u3042\u3068",a:{frontM:.4,shut:.42,part:.7,jaw:.24,dep:.2,neckD:.4,rib:1,pecm:.4,dull:.6},on:1.6,hold:3.4},sleepy:{name:"\u306D\u3080\u3044",use:"\u307E\u3076\u305F\u304C\u91CD\u3044",a:{shut:.68,frontL:.4,frontM:.25,part:.3,neckD:.35,neckZ:[0,.4],dull:.4},on:2,hold:3.4},focus:{name:"\u96C6\u4E2D\u3059\u308B",use:"\u7D30\u304B\u3044\u7269\u3092\u898B\u308B",a:{corr:.42,palp:.42,press:.35,neckF:.4,neckD:.12,pupS:.25},hold:3},effort:{name:"\u529B\u3092\u51FA\u3059",use:"\u5742\u3092\u304B\u3051\u4E0A\u304C\u308B",a:{corr:.95,proc:.6,palp:.6,orb:.3,mass:1,levL:.42,ris:.55,depL:.45,trap:.35,rib:.8},on:.7,shake:.1,hold:2.4},think:{name:"\u8003\u3048\u308B",use:"\u601D\u3044\u51FA\u305D\u3046\u3068\u3059\u308B",a:{eyeU:.7,eyeX:[0,.7],frontL:[.65,.1],corr:[0,.4],puck:.35,bucc:[.35,0],neckZ:[.35,0],dull:.15},t:{puck:.3},hold:3},trouble:{name:"\u3053\u307E\u3063\u3066\u7B11\u3046",use:"\u307E\u3086\u306F\u4E0B\u304C\u308A\u3001\u53E3\u306F\u7B11\u3046",a:{frontM:.95,corr:.3,orb:.3,zyg:.55,bucc:.3,part:.2,neckZ:[0,.3]},t:{zyg:.3},hold:2.6}},X2=Object.keys(wh);var Bx=["sense","force","speed","settle","move","people","fresh"],El=(...i)=>Object.fromEntries(Bx.map((e,t)=>[e,i[t]])),af=["smile","laugh","polite","relief","joy","trouble"],Nx=["sad","tears","worry","angry","pain"],Ux={nagi:{name:"\u30CD\u30BB\u30DE",gain:.72,temper:El(.85,.3,.15,.2,.35,.3,.45),rest:{zyg:.1},mul:{jaw:.6,levL:.6},wait:{lev:.45,frontL:.12},say:["\u9854\u306B\u51FA\u308B\u306E\u304C\u3001\u304A\u305D\u3044","\u51FA\u308B\u524D\u306B\u3001\u76EE\u3060\u3051\u304C\u5C11\u3057\u958B\u304F","\u7B11\u3063\u3066\u3082\u3001\u53E3\u306F\u3042\u307E\u308A\u3042\u3051\u306A\u3044","\u6D88\u3048\u308B\u306E\u3082\u3001\u3086\u3063\u304F\u308A"],hurt:{first:{},then:{sad:.5,knit:.2},wait:6}},ren:{name:"\u30D3\u30E2\u30CA",gain:1.25,temper:El(.55,.9,.9,.85,.9,.9,.9),rest:{zyg:.28,orb:.08,frontL:.08},mul:{jaw:1.15},after:{on:af,s:.7,a:{eyeX:[0,.8],lev:.25,frontM:.35}},say:["\u3059\u3050\u306B\u3001\u5927\u304D\u304F\u51FA\u308B","\u53E3\u304C\u5927\u304D\u304F\u3042\u304F","\u7B11\u3063\u305F\u3042\u3068\u3001\u76F8\u624B\u3092\u3061\u3089\u3063\u3068\u898B\u308B","\u50B7\u3064\u304F\u3068\u3001\u5148\u306B\u7B11\u3046"],hurt:{first:{smile:.8},then:{sad:.35},wait:1.2}},kaya:{name:"\u30AB\u30D4\u30DE",gain:.8,temper:El(.6,.15,.6,.25,.75,.5,.2),rest:{press:.12},mul:{jaw:.3,levL:.3,part:.5},side:{zyg:[1.35,.55]},add:[{on:af,a:{press:.35,ment:.1}},{on:Nx,a:{press:.4,ment:.15,eyeX:[0,.75],neckX:[0,.35]},late:.35}],say:["\u5C0F\u3055\u304F\u3057\u304B\u51FA\u306A\u3044","\u53E3\u3092\u3080\u3059\u3093\u3067\u3001\u304A\u3055\u3048\u308B","\u7B11\u3046\u6642\u306F\u3001\u7247\u304C\u308F\u3060\u3051\u4E0A\u304C\u308B","\u3064\u3089\u3044\u6642\u306F\u3001\u76EE\u3092\u305D\u3089\u3059"],hurt:{first:{smile:.25},then:{knit:.35,sad:.3},wait:2.5}}},of={name:"",temper:El(.5,.5,.5,.5,.5,.5,.5),rest:{},say:[],hurt:{first:{},then:{sad:.4},wait:1}},Ui={smile:{zyg:.95,orb:.55},sad:{frontM:1,corr:.35,dep:.85,ment:.3,eyeD:.6,neckD:.6},knit:{corr:1,proc:.3},brow:{frontL:1,frontM:.8}},lf={A:{name:"\u3072\u304B\u3048\u3081",k:.6,top:1},B:{name:"\u81EA\u7136",k:1,top:1},C:{name:"\u5927\u304D\u3081",k:1.45,top:1.3}};function cf(i,e,t="B",n=!1){let s=n?of:{...of,...Ux[i]},r=e||s.temper,a=(l,d,m)=>l+(d-l)*m,o=lf[t]||lf.B,c=(n?1:s.gain??.35+.9*r.force)*o.k;return{...s,id:i,temper:r,level:t,top:o.top,k:o.k,gain:c,eyes:1-(1-c)*.55,late:.1+1.05*Math.pow(1-r.speed,1.5),rise:.35+.5*(1-r.speed),fall:.4+2*Math.pow(1-r.settle,1.5),stay:1.2*(1-r.settle),left:.25*(1-r.settle),nod:a(.6,1.25,r.move)}}var rs=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),hf=i=>Array.isArray(i)?i:[i,i],kx=new Set(["frontM","frontL","corr","proc","lev","palp","orb","shut"]),Ox=new Set(["startle","pain","glare","effort","yuck","fear"]),zx=new Set([Ke.eyeX,Ke.eyeU,Ke.eyeD,Ke.pupL,Ke.pupS]),Hx=new Set([Ke.neckX,Ke.neckZ,Ke.neckD,Ke.neckU,Ke.neckF,Ke.blush,Ke.tear]),uf=Mh.map(i=>i.no),Gx=new Set(["tear","pupL","pupS","glint","dull"]),Vx=new Set([Ke.shut,Ke.palp,Ke.orb,Ke.press,Ke.puck,Ke.lev,Ke.blush,Ke.tear,Ke.pupL,Ke.pupS,Ke.glint,Ke.dull]);function ff(i,{temper:e,level:t="B",plain:n=!1}={}){let s=cf(i,e,t,n),r=T=>T<24&&!Vx.has(T)?s.top:1,a=ss(),o=ss(),c=ss(),l=ss(),d=new Float32Array(qs).fill(.5),m=[],u=0,g=null,x="calm",R=(T,M,p,w)=>{for(let D in M){let f=Ke[D],[v,b]=hf(M[D]),E=s.side&&!w&&s.side[D]||[1,1],I=p*(w||!s.mul?1:s.mul[D]??1);T.L[f]=Math.max(T.L[f],rs(v*I*E[0],0,r(f))),T.R[f]=Math.max(T.R[f],rs(b*I*E[1],0,r(f)))}},y=(T,M)=>(Ke[T]>=24&&Ke[T]<40?Math.min(1,.6+.4*s.gain):Gx.has(T)?1:kx.has(T)?s.eyes:s.gain)*M;function h(T,M=1,p={}){let w=wh[T];if(!w)return;let D=Ox.has(T)?.3:1,f=p.late??s.late*D,v=(s.add||[]).filter(I=>I.on.includes(T)),b=p.hold??(w.hold||2.4)+s.stay;if(x=T,m=[],!Object.keys(w.a).length)return;let E={};for(let I in w.a)E[I]=hf(w.a[I]).map(C=>C*y(I,M));s.wait&&f>.4&&m.push({t0:u,from:0,end:f+.15,a:s.wait,d:{},on:.5,off:.5,raw:1}),m.push({t0:u,from:f,end:f+b,a:E,d:w.t||{},on:w.on||1,off:w.off||1,left:s.left,shake:w.shake||0,beat:T==="laugh"});for(let I of v)m.push({t0:u,from:f+(I.late||.1),end:f+b,a:I.a,d:{},on:1,off:1,raw:1});s.after&&s.after.on.includes(T)&&m.push({t0:u,from:f+b+.1,end:f+b+.1+s.after.s,a:s.after.a,d:{},on:.4,off:.7,raw:1})}function _(){let T=v=>{let b={};for(let E in v)for(let I in Ui[E])b[I]=Math.max(b[I]||0,Math.min(1,Ui[E][I]*v[E]*1.25*Math.sqrt(s.k)));return b},M=s.hurt,p=T(M.first),w=T(M.then),D=M.wait;x="hurt",m=[],s.wait&&m.push({t0:u,from:0,end:.9,a:s.wait,d:{},on:.5,off:1,raw:1}),Object.keys(p).length&&m.push({t0:u,from:.12,end:D+.1,a:p,d:{},on:.7,off:.6,raw:1}),m.push({t0:u,from:D,end:D+3+s.stay,a:w,d:{},on:1.4,off:1.2,left:s.left,raw:1});let f=(s.add||[]).find(v=>v.on.includes("sad"));f&&m.push({t0:u,from:D+.2,end:D+3+s.stay,a:f.a,d:{},on:1,off:1,raw:1})}function S(T){u+=T;for(let p of uf)l.L[p]=l.R[p]=0,d[p]=s.fall;let M=m.some(p=>u-p.t0>p.from&&u-p.t0<p.end&&!p.a.zyg&&(p.a.corr||p.a.dep||p.a.frontM||p.a.jaw||p.a.puck));R(l,s.rest,M?.1:1,1),g=null;for(let p of m){let w=u-p.t0;if(w<p.from)continue;let D=w>p.end;if(D&&!p.left){for(let v in p.a)d[Ke[v]]=Math.min(d[Ke[v]],s.fall*p.off);continue}let f=D?p.left*Math.exp(-(w-p.end)/3):1;for(let v in p.a)w<p.from+(p.d[v]||0)*(.6+s.rise*.6)||(R(l,{[v]:p.a[v]},f,p.raw),d[Ke[v]]=D?s.fall*p.off:s.rise*p.on);!D&&p.shake&&(g=p)}for(let p of uf)for(let w of["L","R"]){let D=zx.has(p)?.09:Hx.has(p)?Math.max(.7,d[p]*1.2):d[p]*(w==="R"?1.04:1),f=4.7/D,v=c[w][p]-l[w][p],b=o[w][p]+f*v,E=Math.exp(-f*T);c[w][p]=l[w][p]+(v+b*T)*E,o[w][p]=(o[w][p]-f*b*T)*E,a[w][p]=rs(c[w][p]*(p>=24?1:w==="L"?1.03:.97),0,r(p))}if(g){let p=g.beat,w=g.shake*(p?1.6:1);for(let D of["L","R"]){let f=p?Math.max(0,Math.sin(u*27)):Math.sin(u*57)*.6+Math.sin(u*83+1)*.4;if(p)a[D][Ke.jaw]*=1-w*f,a[D][Ke.trap]=rs(a[D][Ke.trap]*(1+2.5*w*f));else for(let v of[Ke.ment,Ke.press,Ke.ris,Ke.frontM,Ke.palp,Ke.mass])a[D][v]=rs(a[D][v]*(1+w*f))}}return a}return{A:a,W:s,play:h,hurt:_,step:S,pose:(T=[0,0])=>({at:[rs(T[0]+(a.L[Ke.neckX]-a.R[Ke.neckX])*.8,-.95,.95),rs(T[1]+(a.L[Ke.neckU]-a.L[Ke.neckD])*.5,-.4,.4)],feel:{shrug:(a.L[Ke.trap]+a.R[Ke.trap])/2,tire:Math.max(a.L[Ke.rib],.4*a.L[Ke.out])}}),rest:()=>{m=[],x="calm"},get now(){return x},get t(){return u}}}var df=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Wx=new Set(["frontM","frontL","corr","proc","palp","orb","shut"]),pf={knit:Ui.knit,brow:Ui.brow,sad:Ui.sad,squint:{palp:.95,corr:.35,orb:.35},tire:{frontM:.25,shut:.12,part:.45}};function mf(i,e){let t=rf(i);if(!t)return null;let n=ff(e),s=n.W,r=ss(),a=!1,o=(l,d)=>{for(let m in l){let u=Ke[m],g=l[m]*d*(Wx.has(m)?s.eyes:s.gain)*((s.mul&&s.mul[m])??1),x=s.side&&s.side[m]||[1,1];r.L[u]=Math.max(r.L[u],df(g*x[0])),r.R[u]=Math.max(r.R[u],df(g*x[1]))}},c=(l,d)=>{let m=Ke[l];r.L[m]=Math.max(r.L[m],d),r.R[m]=Math.max(r.R[m],d)};return{d:n,f:t,play:n.play,hurt:n.hurt,body(l,d,m){let u=n.pose(d||[0,0]),g=Math.abs(u.at[0]-(d?d[0]:0))+Math.abs(u.at[1]-(d?d[1]:0));return{look:d||g>.02?u.at:null,feel:{...l,shrug:Math.max(l&&l.shrug||0,u.feel.shrug,m?.45*m.shoulder:0),tire:Math.max(l&&l.tire||0,u.feel.tire)}}},step(l,d,m){m.joy&&!a&&n.play("joy"),a=!!m.joy,n.step(Math.min(l,.1));for(let g=0;g<qs;g++)r.L[g]=n.A.L[g],r.R[g]=n.A.R[g];o(Ui.smile,m.smile*(1-.8*d.sad));for(let g in pf)d[g]>.01&&o(pf[g],d[g]);let u=m.body;u&&(c("part",.75*u.mouth),c("jaw",.3*u.mouth),c("blush",.8*u.flush)),t.follow(r,{t:m.t})}}}var Ow=Sn(gf()),zw=Sn(vf());var xf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},yf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},_f={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var bf={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Mf=(i,e)=>{let t={H:e.H};for(let n in bf[i])t[n]=+(bf[i][n]*(e[n]||1)).toFixed(4);return t};var Xx=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Yx=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],Sh=i=>Xx.includes(i)?"m":Yx.includes(i)?"f":"";var wf={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Ll=Object.fromEntries(Object.keys(wf).map(i=>[i,Mf(Sh(i),wf[i])])),Sf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Ah={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Af={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Tf={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Ef={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Rf={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Cf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},on={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},ti=(i,e,t)=>({tL:[i,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-i,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),Il={taku:{...on,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...ti(.13,.1,.26)},sou:{...on,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...ti(.09,.06,.2)},kai:{...on,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...ti(.13,.1,.24)},nagi:{...on,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...on,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...on,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...on,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...on,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...ti(.09,.06,.2)},mio:{...on,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...ti(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...on,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...ti(.1,.07,.2)},tomo:{...on,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...ti(.08,.05,.22)},shino:{...on,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...ti(.05,.03,.16)},ritsu:{...on,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...ti(.08,.05,.16)},maki:{...on,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...ti(.14,.11,.26)}},Th={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Qs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var js=Math.PI*2;var Lf=(i,e)=>i.map((t,n)=>t-e[n]),qx=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],Eh=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},If=240,Pl=44,Qx=[.13,.14,.17],jx=[.62,.65,.7];function Pf(i,e,t,n,s,r){r&&(s=n,n=Qx);let a=r?.64:1,o=r?jx:n,c=r?.16:.55,l=(u,g,x,R)=>i.line(u,g,R||n,(x||1)*a),d=e.dir([1,0,0]),m=(u,g)=>u.map((x,R)=>x+d[R]*g);for(let u of[e.rear,e.front]){let g=e.dir([0,1,0]),x=e.dir([0,0,1]),R=(y,h,_)=>u.map((S,A)=>S+(g[A]*Math.cos(y)+x[A]*Math.sin(y))*h+d[A]*_);for(let y=0;y<Pl;y++){let h=y/Pl*js,_=(y+1)/Pl*js;l(R(h,e.radius,0),R(_,e.radius,0),1.7),y%2===0&&l(R(h,e.radius-.045,0),R(_+js/Pl,e.radius-.045,0),.7,o)}for(let y=0;y<10;y++){let h=e.spin+y/10*js,_=y%2?.03:-.03;l(R(h,.02,_),R(h,e.radius-.045,0),c,o)}}for(let[u,g]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(u,g,2.4,s);l(e.seatTop,e.tail.map((u,g)=>(u+e.nose[g])/2),1.6);for(let u of[.045,-.045])l(m(e.bb,u*.7),m(e.rear,u),1.2,s),l(m(e.seatTop,u*.4),m(e.rear,u),1.2,s),l(m(e.headLow,u*.8),m(e.front,u),1.4,s);i.poly([e.nose,e.tailL,e.tail,e.tailR],n,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let u of["L","R"])l(e["bar"+u],e["hood"+u],1.9),l(e["hood"+u],e["lever"+u],1.9),l(e["lever"+u],e["drop1"+u],1.2),l(e["drop1"+u],e["drop2"+u],1.7),l(e.stem,e["pad"+u],.9),l(e["pad"+u],e["aero"+u],1.3),l(e["aero"+u],e["tip"+u],1.3);{let u=Eh(Lf(e.armL,e.armR)),g=Eh(qx(d,u)),x=.082,R=m(e.bb,-.05);for(let y=0;y<16;y++){let h=_=>R.map((S,A)=>{let T=Eh(Lf(u,d.map(M=>M*u.reduce((p,w,D)=>p+w*d[D],0))));return S+(T[A]*Math.cos(_)+g[A]*Math.sin(_))*x});l(h(y/16*js),h((y+1)/16*js),1)}l(R,m(e.rear,-.05),.6)}for(let u of["L","R"])l(e["bb"+u],e["arm"+u],2),l(e["arm"+u],e["pedal"+u],2.2);l(e.bbL,e.bbR,1.6)}var ki=Math.PI/180,Jx=(i,e,t)=>Math.max(e,Math.min(t,i)),Gt=(i,e,t)=>i+(e-i)*t,Kx=i=>(i=Jx(i,0,1),i*i*(3-2*i)),zn=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},Js=i=>[0,Math.cos(i*ki),Math.sin(i*ki)];function Df(i,e){let t=78*i,n=34*i,s={w:.5,hy:0,amp:1,roll:0,pt:0,tw:0,pdrop:0,sp:Js(4+40*i),ch:Js(2+34*i),hd:Js(2+8*i),br:.1};for(let[r,a]of[["L",1],["R",-1]])s["t"+r]=zn([.09*a,-Math.cos(t*ki),Math.sin(t*ki)]),s["s"+r]=zn([.02*a,-Math.cos(n*ki),-Math.sin(n*ki)]),s["d"+r]=s["e"+r]=[0,0,1],s["p"+r]=0,s["y"+r]=0,s["a"+r]=zn([a*.3,-.9,-.75*i*e]),s["f"+r]=zn([a*.05,e>0?-.8:-.25,e>0?.1:.9]),s["g"+r]=0;return s}function Ff(i){let e=Qr(2.5,0);for(let[t,n]of[["L",1],["R",-1]])e["a"+t]=zn([n*.25,Gt(.55,-.75,i),Gt(.8,.3,i)]),e["f"+t]=zn([-n*.05,Gt(.35,-.9,i),Gt(.9,.35,i)]);return e}function Qr(i,e){let t=Kx((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Js(Gt(3,9,t)),ch:Js(Gt(1,7,t)),hd:Js(Gt(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*ki),Math.sin(o*ki)],r={L:[Gt(24,74,t),Gt(30,86,t)],R:[Gt(6,-24,t),Gt(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],d=s(o,c-l+72-20*t);n["t"+a]=zn(s(o,c)),n["s"+a]=zn(s(o,c-l)),n["d"+a]=n["e"+a]=zn(d),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(e*9+o)*.06*(1-t);n["a"+a]=zn([o*Gt(.85,.42,t),Gt(.12,-.75,t)+m,o>0?Gt(0,-.5,t):Gt(.1,.6,t)]),n["f"+a]=zn([o*Gt(.7,.05,t),Gt(.3,-.05,t),Gt(.35,.9,t)]),n["g"+a]=0}return n}var Bf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var as=Bf.scooter,Nf=as.half[1],Uf=Math.PI/180,Rh=i=>[0,Math.cos(i*Uf),Math.sin(i*Uf)];function kf(i,e,t){let{L:n}=i,s=1/e,r=[as.seat[0]*s,(as.seat[1]+Nf)*s,as.seat[2]*s],a=i.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Rh(9+4*a),ch:Rh(16+5*a),hd:Rh(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let d=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,u]=i.reach(i.hip(o,l),d,n.thigh,n.shin,[l*.1,1,.9]),g=i.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=u,o["d"+c]=o["e"+c]=g,o["p"+c]=0,o["y"+c]=l*.12;let x=[l*as.hands[0]*s-r[0],(as.hands[1]+Nf)*s-r[1],as.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,x,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function Of(i,e,t){let{L:n}=i,s=t.ride,r=i.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),d={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(t.bank||0),1,.05])},m=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[g,x]of[["L",1],["R",-1]]){let R=[x*(.1+.04*r)-m[0],n.ank-m[1],(x>0?.05+.06*r:-.03-.07*r)-m[2]],[y,h]=i.reach(i.hip(d,x),R,n.thigh,n.shin,[x*.25,0,1]),_=i.norm([x*.28,0,1]);d["t"+g]=y,d["s"+g]=h,d["d"+g]=d["e"+g]=_,d["p"+g]=0,d["y"+g]=x*.28;let S=.2+.2*r+x*c*1.5;d["a"+g]=i.norm([x*S,-1,-.06-o]),d["f"+g]=i.norm([x*(S*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return d.lo=-m[1],i.place(u>.01?i.blend(d,{...Qr(1.5,s.t),lo:d.lo},u*.8):d,i.frame({size:1,off:m,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var mw=Math.PI*2,zf=(i,e,t)=>i+(e-i)*t,Gf=(i,e,t)=>Math.max(e,Math.min(t,i)),Dl=i=>(i=Gf(i,0,1),i*i*(3-2*i)),Zx={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},$x={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Hf=["squint","knit","brow","sad","smile","shrug","tire"];function Vf(i,e){let t={...$x,...Zx[i]},n=(e||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Hf.map(y=>[y,0]))},a=0,o=0,c=1,l=1.5,d=-1,m=0,u=0,g=0,x=0,R=4;return r.step=(y,h,_,S=0,A=null)=>{if(h=h||{},(c-=y)<0){let f=s()<.45,v=t.wide*(1-.8*S);a=f?0:(s()-.5)*1*v,o=f?0:(s()-.55)*.35*v,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&d<0&&(d=0)}let T=_?_[0]:a,M=_?_[1]:o,p=1-Math.exp(-y/.035),w=1-Math.exp(-y/.32);r.x+=(T-r.x)*p,r.y+=(M-r.y)*p,r.hx+=(T*.55-r.hx)*w,r.hy+=(M*.5-r.hy)*w,d<0&&(l-=y)<0&&(d=0,m=s()<.18?1:0,l=t.blink*(.4+1.2*s())),d>=0&&(d+=y,r.blink=d<.07?Dl(d/.07):d<.1?1:1-Dl((d-.1)/.15),d>.27&&(r.blink=0,d=m?-0:-1,m&&(m=0,d=0))),(R-=y)<0&&(x=s()<.5?0:.35+.5*s(),R=3+4*s()),g+=(x-g)*(1-Math.exp(-y/.7));for(let f of Hf){let v=f==="squint"||f==="shrug"?.12:f==="smile"||f==="sad"?t.late:.3;r.f[f]+=((h[f]||0)-r.f[f])*(1-Math.exp(-y/v))}u=(u+y*zf(t.breath,38,r.f.tire)/60)%1;let D=u<.4?Dl(u/.4):1-Dl((u-.4)/.5);return r.breath=A?A.swell:(D-.45)*zf(1,1.8,r.f.tire),r.wake+=y,r.smile=Gf(t.smile+.35*g+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Fl=5,Wf=i=>{let e=Ah[i]||Ah[Sh(i)]||[],t=[];for(let n=0;n<Fl;n++){let[s,r,a,o,c]=e[n]||[0,1,0,0,0];t.push(new Xe(s,1/r,a,o),new Xe(c,0,0,0))}return{value:t}},Xf=()=>({value:Array.from({length:Fl*2},(i,e)=>new Xe(0,e%2?0:1,0,0))}),Bl=`uniform vec4 uFig[${Fl*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${Fl};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var ey=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),Cn={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}},Ks={none:{n:"\u7D20\u9854",say:"\u4F55\u3082\u3064\u3051\u306A\u3044",of:{}},morning:{n:"\u671D\u306E\u753A",say:"\u306A\u3058\u3080\u8272\u3060\u3051\u3067\u3001\u624B\u65E9\u304F",of:{base:"veil",cheek:"coral",lid:"sand",line:"tea",lash:"soft",brow:"ash",lip:"beige",nail:"clear"}},after:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306E\u307E\u3076\u305F\u3068\u3001\u306C\u308C\u305F\u3064\u3084",of:{base:"pearl",cheek:"rose",lid:"rain",line:"navy",lash:"long",lip:"peach",glow:"pearl",nail:"rain"}},sunset:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u3068\u6731\u3092\u3001\u5E83\u304F",of:{base:"veil",cheek:"sunny",lid:"dusk",line:"tea",lash:"both",brow:"warm",lip:"vermil",glow:"honey",nail:"vermil"}},night:{n:"\u706F\u306E\u591C",say:"\u591C\u9053\u306E\u76EE\u3082\u3068\u306B\u3001\u91D1\u306E\u5149",of:{base:"shade",cheek:"plum",lid:"smoke",line:"wing",lash:"both",brow:"black",lip:"brick",glow:"honey",nail:"night"}}},xi={lotion:{n:"\u3057\u305A\u304F\u306E\u5316\u7CA7\u6C34",say:"\u808C\u306B\u3046\u308B\u304A\u3044\u3002\u671D\u304B\u3089\u5915\u65B9\u307E\u3067",moist:1,eye:.1,half:6},cream:{n:"\u591C\u306E\u30AF\u30EA\u30FC\u30E0",say:"\u3057\u3063\u3068\u308A\u3057\u305F\u3064\u3084\u304C\u3001\u9577\u304F\u3064\u3065\u304F",moist:1.15,blood:.25,eye:.15,half:14},sun:{n:"\u3072\u306A\u305F\u306E\u65E5\u713C\u3051\u6B62\u3081",say:"\u65E5\u306A\u305F\u306B\u3044\u3066\u3082\u3001\u8D64\u304F\u306A\u308A\u306B\u304F\u3044",guard:.88,moist:.2,half:4},pack:{n:"\u96E8\u3050\u3082\u306E\u30D1\u30C3\u30AF",say:"\u3044\u3061\u3070\u3093\u3046\u308B\u304A\u3046\u3002\u3088\u304F\u4F11\u3093\u3060\u9854\u306B",moist:1.6,blood:.35,eye:.35,half:9},warm:{n:"\u76EE\u3082\u3068\u306E\u6E29\u3081\u5E03",say:"\u76EE\u306E\u4E0B\u306E\u304F\u307E\u304C\u3001\u3046\u3059\u304F\u306A\u308B",eye:.8,blood:.3,half:8},cheek:{n:"\u307B\u304A\u306E\u6E29\u3081\u30B8\u30A7\u30EB",say:"\u307B\u304A\u306B\u8840\u8272\u304C\u3082\u3069\u308B",blood:1.35,moist:.3,half:3},hair:{n:"\u3064\u3070\u304D\u8272\u306E\u9AEA\u6CB9",say:"\u9AEA\u306E\u3064\u3084\u306E\u5E2F\u304C\u3001\u306F\u3063\u304D\u308A\u3059\u308B",hair:1.5,half:16},lip:{n:"\u307F\u3064\u308D\u3046\u306E\u68D2",say:"\u304F\u3061\u3073\u308B\u306E\u3001\u304B\u3055\u3064\u304D\u304C\u6D88\u3048\u308B",lip:1.2,half:4}},ty=["moist","blood","eye","hair","lip","guard"],Ch={moist:-.85,blood:-.7,eye:.85,hair:-.8,lip:-.8,guard:0};function Lh(i={}){let e=new Map,t={burn:i.burn||0,base:{moist:0,blood:0,eye:0,hair:0,lip:0,guard:0,...i}};return t.use=n=>(xi[n]&&e.set(n,1),t),t.step=(n,s=0)=>{let r=Math.max(1,Math.ceil(n*4));for(let a=0;a<r;a++){t.burn=Math.max(0,Math.min(1.2,t.burn+(s*(1-t.now().guard)*.2-.01)*n/r));for(let[o,c]of e){let l=c*.5**(n/r/xi[o].half);l<.02?e.delete(o):e.set(o,l)}}return t},t.now=()=>{let n={...t.base};for(let[s,r]of e)for(let a of ty)xi[s][a]&&(n[a]=a==="eye"?n[a]*(1-Math.min(1,xi[s][a]*r)):a==="guard"?Math.max(n[a],xi[s][a]*Math.min(1,r*1.6)):n[a]+xi[s][a]*r*(n[a]<0?1:.75));return n.moist=Math.min(1.1,n.moist),n.blood=Math.min(1,n.blood),n.hair=Math.min(1,n.hair),n.lip=Math.min(1,n.lip),n.burn=t.burn,n},t}var ln=()=>({value:new Xe}),Yf=()=>({uBase:ln(),uCare:ln(),uCare2:ln(),uChkS:{value:new Xe(.047,0,.0145,.008)},uChkT:ln(),uLidO:ln(),uLidU:ln(),uSpk:ln(),uLine:ln(),uLineS:ln(),uLashS:ln(),uBrowC:ln(),uLipF:{value:new Xe(1,0,0,0)},uHi:ln(),uNail:ln(),uNail2:ln()}),Ih=(i,e)=>{let t=g=>Cn[g].of[e[g]]||null,n=(g,x,R)=>i[g].value.set(...x?ey(x):[0,0,0],R||0),s=t("base")||{},r=t("cheek"),a=t("lid"),o=t("line"),c=t("lash")||{},l=t("brow"),d=t("lip"),m=t("glow")||{},u=t("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",o&&o.c,o&&o.k),i.uLineS.value.set(o?o.wing:0,o?o.low:0,0,0),i.uLashS.value.set(c.len||0,c.low||0,0,0),n("uBrowC",l&&l.c,l&&l.k),d?(n("uLipC",d.c,d.k),i.uLipF.value.set(d.gloss==null?1:d.gloss,d.grad||0,d.matte||0,d.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",m.c,m.k),i.uSpk.value.set(a&&a.spark||0,m.spark||0,u.style||0,0),n("uNail",u.c,u.k),n("uNail2",u.c2||u.c,0)},qf=(i,e)=>{i.uCare.value.set(e.moist||0,e.blood||0,e.eye||0,e.hair||0),i.uCare2.value.set(e.lip||0,e.burn||0,0,0)},Qf="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",jf=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,Jf=`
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
`;var ny={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},Kf=i=>{let e=ny[i];return{uIr:{value:e?e.k:0},uIrL:{value:new it},uIrR:{value:new it(...e?e.r:[1,1])},...Object.fromEntries([0,1,2,3].map(t=>[`uIr${t}`,{value:new te(...e?e.col[t]:[0,0,0])}]))}},Zf="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",$f="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",ed=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,td=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var sd={nagi:{lipY:1.37887,mouthW:.01188,bow:12.32,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},iy={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},sy={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},rd=i=>!!sd[i]&&!Ys,os=i=>new te(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),Ph=([i,e])=>{let t=os(i);return new Xe(t.x,t.y,t.z,e)};function Ul(i,e,t){let n={...iy[t],...(sy[e]||{})[t]||{}};i.uLipC.value.copy(Ph(n.lip)),i.uChk.value.copy(Ph(n.cheek)),i.uLid.value.copy(Ph(n.lid)),Ih(i,{})}function ad(i,e,t={}){Ul(i,e,"bare"),Ih(i,t)}var od=qf,jr={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},ry={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Bh(i,e,t){let n=jr[t]||ry[e]||jr.base,s=os(n.tone),r=os(jr.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var Nl={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function Nh(i,e){let t=Nl[e]||Nl.none,n=s=>os(s||"#000000");i.uLn0.value.set(...n(t.ring),t.k),i.uLn1.value.set(...n(t.mid),(t.size||1)-1),i.uLn2.value.set(...n(t.lit),(t.edge||[0])[0]),i.uLn3.value.set(...n((t.in||[])[0]),(t.in||[0,0])[1]),i.uLn4.value.set((t.edge||[0,.1])[1],...t.ray||[0,0],0)}var ld=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Dh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Fh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],nd=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],id=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],ay=i=>i.toFixed(4),Zs=(i,e,t,n)=>`const vec${n-t} ${i}[${e.length}]=vec${n-t}[${e.length}](${e.map(s=>`vec${n-t}(${s.slice(t,n).map(ay).join(",")})`).join(",")});`,oy=`${Zs("LA",Dh,0,3)}${Zs("LB",Dh,3,6)}${Zs("RA",Fh,0,3)}${Zs("RB",Fh,3,6)}${Zs("FO",nd,0,4)}${Zs("PA",id,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Dh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Fh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${nd.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${id.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,ly=`${ns}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${Qf}${Zf}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${ld}
${oy}
float gs(float x,float w){x/=w;return exp(-x*x);}
${jf}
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
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${Jf}}}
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
${ed}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${td}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function cd(i,e,t,n,s,r=.5){let a=sd[i],o={...Yf(),...Kf(i),uLow:{value:new Xe(...a.low||[0,0,0,0])},uFold:{value:new Xe(...a.fold||[0,0,0,0])},uSeam:{value:new Xe(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:Wf(i),uCast:{value:os(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new te(1,1,1)},uSkSh:{value:new te(1,1,1)},uMole:{value:new Xe(9,9,9,9)},uMark:{value:new Xe},uLn0:{value:new Xe},uLn1:{value:new Xe},uLn2:{value:new Xe},uLn3:{value:new Xe},uLn4:{value:new Xe(.1,0,0,0)},uTip:{value:os(a.tip)},uShine:{value:os(a.shine)},uGaze:{value:new te},uFace:{value:new Xe},uLipC:{value:new Xe},uChk:{value:new Xe},uLid:{value:new Xe},uAtF:{value:new Xe(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};Ul(o,i,"bare"),Bh(o,i),Nh(o,"none");let c=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new Ct({uniforms:Object.assign({},e.uniforms,Nt,t,o),side:It,fragmentShader:ly,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+hd(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,$f+"}")}),U:o}}var cy=Bl+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,hd=i=>i.replace("vec3 place(){",cy+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function ud(i,e){let t=i.attributes.glow,n=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new Wt;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new Rt(s,new Ct({uniforms:e.mat.uniforms,side:It,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function fd(i,e,t,n=1,s={}){let r=i.material,a=new Rt(i.geometry,new Ct({side:Lt,uniforms:Object.assign({},r.uniforms,Nt,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+hd(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${ns}${ld}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var gd=window.LightJoints,Uh=window.LightGait,$s=window.LightStride,hy=window.LightStand,kl=window.LightWeight,ls=window.LightPeople,Hh=window.TriCore,Hn=window.TriBike,Jr=window.TriSwim,Zr=window.TriBody,Ln=window.TriMuscle,uy={...xf,...Ef},fy={...yf,...Rf},dy={..._f,...Cf},{clamp:Jt,mix:Gl,ss:kh,soft:jw,sub:Kr,add:Oh,len:Ol,reach:py,norm:dd,lerp:pd}=Hh,my={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Tf},md=[["L","left",1],["R","right",-1]],zl=(i,e,t)=>{if(t<=0)return i;if(t>=1)return e;let n={};for(let s in e){let r=i[s],a=e[s];n[s]=r==null?a:typeof a=="number"?Gl(r,a,t):a.map((o,c)=>Gl(r[c],o,t))}return n};ls.TABLE.asa=ls.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Ll)ls.TABLE[i]={body:{...Ll[i]},...Af[i]},Zr.MADE[i]=Sf[i];var Gh=i=>Object.assign({},ls.get(i,"body"),Zr.BASE,Zr.MADE[i]);function zh(i,e){let t=Object.assign(Gh(i),e||{});return Object.assign(ls.TABLE[i].body,t,Zr.girths(t)),Zr.body(t)}async function vd(i){let e=async a=>URL.createObjectURL(new Blob([await yl(a)])),t=await e(i),n=await $0(t),s={},r=[...n.ids];URL.revokeObjectURL(t);for(let a of r)s[a]=zh(a);return{ids:r,body:a=>s[a],flesh:Gh,has:a=>n.has(a),more:async a=>{let o=await e(a);try{for(let c of await n.add(o))s[c.id]=zh(c.id),r.includes(c.id)||r.push(c.id)}finally{URL.revokeObjectURL(o)}},shape:(a,o)=>s[a]=zh(a,o),make:a=>by(n,a,s[a])}}var gy=(i,e,t,n,s,r)=>{if(!Il[i])return hy.joints(i==="asa"?"rina":i,e,t,n);let a=ls.sway(r&&Th[i]?Object.assign({},Il[i],Th[i]):Il[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let d of r?["aL","fL"]:["aL","aR","fL","fR"])o[d]=[a[d][0]*(1+.05*s.breath-.35*l),a[d][1],a[d][2]+.012*c+(d[0]==="f"?.12:.05)*l]}return gd.joints({q:o,yaw:e,bank:0},[0,0,0])},vy=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,xy=`${ns}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ys?"":`{${vy}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Hl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],yy=i=>{i=Jt(i,2,6.5);let e=0;for(;e<Hl.length-2&&i>Hl[e+1][0];)e++;let[t,n]=Hl[e],[s,r]=Hl[e+1];return Math.min(1,Gl(n,r,(i-t)/(s-t))/$s.stepLen(i))},_y=i=>(i.aR=dd(pd(i.aR,[-.34,-.9,-.26],.68)),i.fR=dd(pd(i.fR,[-.16,-.3,.94],.68)),i);function by(i,e,t){let n=i.make(e),s=n.h,r=new tn,a=new Float32Array(Ln.N*2),o={uInk:{value:new lt(1,1,1)},uBg:Nt.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new lt(1,.36,.12)},uAct:{value:a}},c=Gh(e),l=n.body.geometry.toNonIndexed(),d=l.attributes.position,m=d.count,u=l.attributes.si.array,g=l.attributes.sw.array,x=l.attributes.normal.array,R=l.attributes.mu.array,y=n.U.uLo.value,h=n.U.uSz.value,_=new Float32Array(m*3);for(let k=0;k<m;k++){let he=0;for(let we=1;we<4;we++)g[k*4+we]>g[k*4+he]&&(he=we);let ae=y.x+d.getX(k)*h.x,Y=y.y+d.getY(k)*h.y,le=y.z+d.getZ(k)*h.z,J=l.attributes.sway.array[k]>0,[se,xe]=J?[0,0]:Ln.where(ae,Y,le,x[k*3+2]/127,x[k*3+1]/127,ei[u[k*4+he]]);_[k*3]=k%3,_[k*3+1]=se+(ae<0?Ln.N:0),_[k*3+2]=xe,se===8&&xe>0&&(R[k*4]=(ae>0?0:4)+3,R[k*4+1]=Math.round(xe*127))}l.setAttribute("cm",new Et(_,3)),l.deleteAttribute("line");let S=n.body.material,A=rd(e)?cd(e,S,o,Ln.N*2,Qs[e]||.9,Jt(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,T=A?A.mat:new Ct({uniforms:Object.assign({},S.uniforms,Nt,o),side:It,fragmentShader:xy,vertexShader:`attribute vec3 cm;uniform float uAct[${Ln.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Qs[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Qs[e]?".036":".055")+",q.z)*step("+(Qs[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),M=new Rt(l,T);M.frustumCulled=!1,r.add(M),A&&r.add(fd(n.line,{},Qs[e]||.9,A.U.uNape.value,A.U),ud(l,A));let p=A?Vf(e,e.charCodeAt(0)+e.length):null,w={color:new lt(1,1,1)},D=new al(If);r.add(D.mesh),D.mesh.visible=!1;let f=new lt,v=Uh.create({},s),b=$s.create(uy[e]||{},s),E=kl.create(my[e],ls.get(e,"wear")),I=Ln.create(),C=Hn.create(fy[e],s),P=Jr.create(dy[e],s),N=b.st.len||1;$s.stand(b,0),$s.go(b);let G=0,W=2,q="",K=0,O={k:0},F=new te,z=k=>n.bone(k,F).toArray(),V=(k,he,ae)=>gd.joints({q:k,yaw:he,lo:k.lo,bank:-(ae||0)},[0,0,0]),j=Ll[e]?3:2;function Q(k,he,ae,Y){let le=Oh(he,k.hiL.map((xe,we)=>(xe+k.hiR[we])/2*s)),J={dt:0,bb:ae.bb,wind:ae.wind,lid:ae.lid,blink:ae.blink,smile:ae.smile},se=he;for(let xe=0,we=Y?j:1;xe<we;xe++){n.set(k,se,J);let ge=z("leftUpperLeg"),De=z("rightUpperLeg");if(se=se.map((Le,Re)=>Le+le[Re]-(ge[Re]+De[Re])/2),Y)for(let[Le,Re]of md){let ie=z(Re+"UpperArm"),Te=z(Re+"LowerArm"),U=z(Re+"Hand"),de=le.map((Ye,ze)=>Ye-(ge[ze]+De[ze])/2),Fe=Oh(ie,de),Ne=Kr(k["el"+Le],k["sh"+Le]),[Se,st]=py(Fe,Y[Le],Ol(Kr(Te,ie)),Ol(Kr(U,Te)),Ne);k["el"+Le]=Oh(k["sh"+Le],Se,.25),k["fd"+Le]=st}}return n.set(k,se,ae),se}{let k=[0,1].map(he=>{let ae=Hn.create({},s);for(let we=0;we<90;we++)Hn.step(ae,{v:9,lean:he},.05);let Y=Hn.body(ae,Hn.pose(ae),{unit:1,at:[0,0,0]});Q(Y,[0,0,0],{dt:0});let le=z("leftUpperArm"),J=z("rightUpperArm"),se=z("leftLowerArm"),xe=z("leftHand");return{sh:[(le[0]-J[0])/2/s,((le[1]+J[1])/2-Hn.GEOM.bb)/s,(le[2]+J[2])/2/s],ua:Ol(Kr(se,le))/s,fa:Ol(Kr(xe,se))/s}});Hn.tune(C,k[0].sh,k[1].sh,k[0].ua,k[0].fa)}let Z;return{id:e,root:r,look:o,bikeMat:w,face:k=>{k||(Z=null)},play:(k,he)=>Z&&Z.play(k,he),hurt:()=>Z&&Z.hurt(),dressy:!!A,makeup:k=>A&&Ul(A.U,e,k),skin:k=>A&&Bh(A.U,e,k),lens:k=>A&&Nh(A.U,k),cosme:k=>A&&ad(A.U,e,k),care:k=>A&&od(A.U,k),body:t,act:I.act,bike:C,run:b,get hit(){return q},get stroke(){return P.ph},head:()=>n.bone("head"),bone:k=>n.bone(k),set(k,he,ae){q="";let Y=k.yaw,le=Math.sin(Y),J=Math.cos(Y),se=[k.x,k.y,k.z];G+=((k.air?1:0)-G)*(1-Math.exp(-ae/.07)),(W-=ae)<-.14&&(W=2+Math.random()*3);let xe={dt:ae,wind:[0,0,0],blink:W<0?1:0,lid:W<0?1:0,smile:k.joy?.7:.15,mouth:0,ef:0};if(D.mesh.visible=k.mode==="bike"&&!k.ride,p){let we=null;if(k.look){let U=n.bone("head",F),de=k.look[0]-U.x,Fe=k.look[1]-U.y-.06,Ne=k.look[2]-U.z,Se=Math.atan2(de*Math.cos(Y)-Ne*Math.sin(Y),de*Math.sin(Y)+Ne*Math.cos(Y));we=[Jt(Se,-.95,.95),Jt(Math.atan2(Fe,Math.hypot(de,Ne)),-.4,.4)]}Z===void 0&&(Z=mf(this,e));let ge=k.feel;if(Z){let U=Z.body(ge,we,k.body);we=U.look,ge=U.feel}let De=p.step(ae,ge,we,k.v>.5?1:0,k.body),Le=De.f,Re=A.U;xe.blink=xe.lid=Math.max(De.blink,.42*Le.squint);{let U=Math.max(De.smile,k.joy?.85:0),de=Jt((U-.45)/.35,0,1),Fe=de*de*(3-2*de);Re.uSmile.value=U*(1-Fe)*1.5,xe.smile=U*Fe}xe.bb=De.breath*1.1;let ie=Jt((De.x-De.hx)*1.5,-1,1),Te=Jt((De.y-De.hy)*2.4,-1,1);Re.uGrip.value=k.hold?1:0;{let U=.02+.09*Le.sad;Re.uIrL.value.set(U*Math.sin(he*1.1),.5*U*Math.cos(he*1.7))}Re.uOpen.value=Jt(xe.smile*4,0,1),Re.uGaze.value.set(.0046*ie,.003*Te,-.007*Jt(xe.blink*2-1,0,1)),Re.uFace.value.set(Le.brow-.35*Le.squint+.06*De.breath,Le.knit+.3*Le.squint,Le.squint+.5*xe.smile,Le.sad),Z&&(xe.blink=xe.lid=De.blink,xe.smile=0)}if(k.ride){let we=k.go||0;xe.wind=[-le*we*.035,.012*we,-J*we*.035],k.ride.kind==="scooter"?Q(kf(Hh,s,k),se,xe,k.ride.hands):Q(Of(Hh,s,k),se,xe),Ln.rest(I,ae)}else if(k.mode==="bike"){let we=Math.tan(Jt(k.tilt||0,-1,1)),ge=!k.coast&&!k.air&&!k.dash&&we>(O.k>.5?.04:.08)&&k.v<9&&k.v>.8?1:0;O.k=ge,Hn.step(C,{v:k.v,lean:k.dash?1:0,stand:ge,coast:k.coast,air:k.air},ae);let De=Hn.pose(C),Le={yaw:Y,bank:k.bank||0,slope:we},Re=Hn.body(C,De,{unit:1,at:[0,0,0],...Le}),ie=Hn.parts(C,{at:se,...Le});xe.wind=[-le*k.v*.035,.012*k.v,-J*k.v*.035],Q(Re,se,xe,{L:ie.wristL,R:ie.wristR}),Ln.rest(I,ae);let Te=w.color.getRGB(f,Zt).toArray(),U=o.uInk.value.toArray();D.begin(),Pf(D,ie,0,Te,U.map((de,Fe)=>Gl(de,Te[Fe],.45)),!Ys),D.end()}else if(k.mode==="swim"){let we=Math.sin(he*1.7)*.05;k.dash&&!P.one&&P.push<.6&&Jr.pull(P),Jr.step(P,{v:k.v,under:k.surf?0:1,push:k.dash?1:Jt(k.v/3.4,0,.85)},ae);let ge=kh(P.sp),De=Jr.body(P,Jr.pose(P,{}),{unit:1,at:[0,0,0],yaw:Y,pitch:k.pitch||0,bank:k.bank||0});P.hit&&k.surf&&(q=P.hit),xe.wind=[-le*k.v*.05+J*we,.07*(1-ge)-(k.vy||0)*.05,-J*k.v*.05-le*we],Q(De,se,xe),Ln.rest(I,ae)}else{let we=k.v,ge=kh((we-1.9)/.9),De=ae?(we-K)/ae:0;K=we,Uh.step(v,Math.min(we,2.4),ae,k.slope||0),b.st.len=N*yy(Math.max(we,2.2)),$s.step(b,{v:Math.max(we,2.2),a:Jt(k.acc==null?De:k.acc,-5,5),slope:k.slope||0},ae),!k.air&&we>.4&&(q=we>2.2?b.hit:v.hit);let Le=k.hold?_y:U=>U,Re=ge<1?V(Le(Uh.pose(v,Math.sin(he*1.7)*.4)),Y):null;if(ge>0){let U=$s.pose(b,{dig:Jt((we-4.5)/3.5,0,.55)});k.air&&(b.load=0),kl.body(E,b,U,ae);let de=V(Le(U),Y,k.bank);Re=Re?zl(Re,de,ge):de}let ie=Jt(1-we/.5,0,1);ie>0&&(Re=zl(Re,gy(e,Y,Math.sin(he*1.7),he,p,k.hold),ie)),G>.01&&(Re=zl(Re,V(k.climb?Ff(Jt((k.y-k.climb.from)/Math.max(.3,k.climb.y-k.climb.from),0,1)):Qr(k.vy||0,he),Y),kh(G))),k.squat&&(Re=zl(Re,V(Df(k.squat,k.load?1:-1),Y),Jt(k.squat*3,0,1))),k.air||ge<=0?Ln.rest(I,ae):Ln.step(I,b,ae,{acc:k.acc||0,slope:k.slope||0});let Te=b.v;b.v=we/s,kl.soft(E,b,Re,Y,ae),b.v=Te,md.forEach(([U],de)=>{let Fe=I.act[U],Ne=E.mu,Se=kl.P.bulge;Ne[de*4][0]=Se[0]*Fe[1]*c.muL,Ne[de*4+1][0]=Se[1]*Fe[2]*c.muL,Ne[de*4+2][0]=Se[2]*Fe[3]*c.muL,Ne[de*4+3][0]=.006*Fe[8]*c.muU}),xe.weight=E,n.set(Re,se,xe)}Z&&p&&Z.step(ae,p.f,{smile:p.smile,joy:k.joy,body:k.body,t:he}),this.lid=xe.lid,a.set(I.act.L,0),a.set(I.act.R,Ln.N)}}}var My={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},wy=`${Bl}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uAim;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform vec3 uRope[16];uniform float uRopeOn;uniform float uInk,uSink,uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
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
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?max(uCape*.12,uInk):0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */e.z-=uSink*smoothstep(.185,.135,abs(q.x))*smoothstep(1.1,1.16,q.y);/* \u8155\u3092\u4E0B\u308D\u3059\u3068\u3001\u80A9\u306E\u808C\u304C\u524D\u3078\u3075\u304F\u3089\u3080\uFF1A\u305D\u3067\u3050\u308A\u306E\u6240\u306F\u3001\u5E03\u3092\u624B\u524D\u306B\u898B\u305B\u308B */if(uEdge>0.&&abs(q.x)<.06&&q.y>.7&&q.y<.93)e.z-=.03;/* \u307E\u305F\u306E\u6298\u308A\u76EE\u3067\u3001\u8F2A\u90ED\u7DDA\u304C\u9ED2\u3044\u7A74\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,Sy=`${ns}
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
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function Vh(i,e,t,n){let s=o=>{let c=new te(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Nt,i,{map:{value:t},uLo:{value:new te(...e.lo)},uSz:{value:new te(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new it(...e.size)},uBack:{value:new Xe(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:n.tone&&n.tone.isVector3?n.tone:s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:n.under&&n.under.isVector3?n.under:s(n.under)},uWeave:{value:My[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new Xe(0,0,0,0)},uAim:{value:n.aim||new te(0,0,1)},uGrip:{value:n.grip||new te},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new it(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uSink:{value:n.sink||0},uRope:{value:n.rope||Array.from({length:16},()=>new te)},uRopeOn:{value:n.rope?1:0},uInk:{value:n.ink||0},uDim:{value:new te(...n.dim||[.95,1,1.12])},uFine:{value:new Xe(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new it(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new it(...n.tuck||[0,0])},uClip:{value:new it(...n.clip||[-9,9])}}),a=o=>new Ct(Object.assign({uniforms:r,vertexShader:wy,fragmentShader:Sy,side:It},o));return n.edge?[a({side:Lt})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:Ps})]:[a({})]}var Ay=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Yh=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Ty=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),Oi=(i,e,t)=>{let n=Yh(i),s=Yh(e);return Ty(n.map((r,a)=>r+(s[a]-r)*t))},ft=Math.PI*2,er=(i,e,t,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let d=s-e+c%2*e/2;d<s+a+e;d+=e)n(d+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},Wh=(i,e)=>{i.beginPath();let t=e.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(e[t-1],e[0]);i.moveTo(...s);for(let r=0;r<t;r++)i.quadraticCurveTo(...e[r],...n(e[r],e[(r+1)%t]));i.fill()},Xh={none(){},stripe(i,e,t){i.fillStyle=t.c;for(let n=Math.ceil(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)t.from!=null&&n<t.from||t.to!=null&&n>t.to||(i.fillRect(e[0],n,e[2],t.w),t.twin&&i.fillRect(e[0],n+t.w*2.1,e[2],t.w))},pin(i,e,t){i.fillStyle=t.c;let n=Math.ceil(e[2]/2/t.g);for(let s=-n;s<=n;s++){let r=s*t.g+(t.off||0);i.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&i.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(i.fillStyle=t.c2,i.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),i.fillStyle=t.c)}},gingham(i,e,t){i.fillStyle=t.c,i.globalAlpha=.5;for(let n=Math.floor(e[0]/t.g)*t.g;n<e[0]+e[2];n+=t.g)i.fillRect(n,e[1],t.g/2,e[3]);for(let n=Math.floor(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)i.fillRect(e[0],n,e[2],t.g/2);i.globalAlpha=1},madras(i,e,t){let n=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let d=Math.floor(c/t.g)*t.g+r*t.g;d<l;d+=t.g)s?i.fillRect(e[0],d,e[2],a*t.g):i.fillRect(d,e[1],a*t.g,e[3])}i.globalAlpha=1},dots(i,e,t,n){i.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)i.beginPath(),i.arc(o,a,t.w,0,ft),i.fill()},leaf(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ft);let o=t.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=t.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*ft/5),Wh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=t.c4||t.c,i.beginPath(),i.arc(0,0,o*.1,0,ft),i.fill()}i.restore()})},floret(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ft);let o=t.g*(.17+.07*a());i.strokeStyle=t.c2,i.lineWidth=t.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=t.c2,Wh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*ft/5)*o*.62,Math.sin(c*ft/5)*o*.62,o*.46,0,ft),i.fill();i.fillStyle=t.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,ft),i.fill(),i.restore()})},ripple(i,e,t,n){er(e,t.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*ft,l=t.g*(.08+.03*a());i.strokeStyle=a()<.75?t.c:t.c2;for(let d=1;d<=o;d++)i.lineWidth=t.g*.022*(1.4-d/o*.7),i.beginPath(),i.ellipse(s,r,l*d*1.35,l*d*.8,0,c+d*.7,c+d*.7+ft*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=t.c3,i.beginPath(),i.arc(s+l,r+l*.4,t.g*.03,0,ft),i.fill())})},pinwheel(i,e,t,n){er(e,t.g,n,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];i.save(),i.translate(s,r),i.rotate(a()*ft);let l=Math.floor(a()*3);for(let d=0;d<4;d++)i.save(),i.rotate(d*ft/4),i.fillStyle=c[(l+d%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=t.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,ft),i.fill(),i.restore()})},asagao(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;i.strokeStyle=t.c3,i.lineWidth=t.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=t.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),Wh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let d=l/40*ft,m=o*(1+.05*Math.cos(d*5));i.lineTo(Math.cos(d)*m,Math.sin(d)*m)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*ft/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,ft),i.fill(),i.restore()})},flock(i,e,t,n){i.fillStyle=t.c,er(e,t.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*ft;i.moveTo(s,r),i.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,ft)}i.fill()})},drops(i,e,t,n){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*n()**1.9,a=e[0]+e[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=t.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,ft),i.fill(),i.globalAlpha=.95,i.fillStyle=t.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,ft),i.fill()}i.globalAlpha=1},dip(i,e,t){let n=i.createLinearGradient(0,t.from,0,t.to);n.addColorStop(0,t.c),n.addColorStop(1,t.c+"00"),i.fillStyle=n,i.fillRect(...e)},block(i,e,t){for(let[n,s,r]of t.b)i.fillStyle=r,i.fillRect(e[0],n,e[2],s-n)}},Ey={wave(i,e){i.strokeStyle=e.c,i.lineCap="round";for(let t=0;t<4;t++){i.lineWidth=.0075-t*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(n/60*ft*2.5+t*1.1)*e.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,e){i.fillStyle=e.c,i.fillRect(-e.s/2,.004,e.s,e.w||.012),i.fillStyle=e.c2||e.c,i.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(i,e){i.fillStyle=e.c,i.beginPath(),i.arc(0,0,e.s*.3,0,ft),i.fill(),i.lineWidth=e.s*.055,i.strokeStyle=e.c2,i.lineCap="round";for(let t=0;t<14;t++){let n=t/14*ft;i.beginPath(),i.moveTo(Math.cos(n)*e.s*.39,Math.sin(n)*e.s*.39),i.lineTo(Math.cos(n)*e.s*(.47+.05*(t%2)),Math.sin(n)*e.s*(.47+.05*(t%2))),i.stroke()}},wheel(i,e){i.strokeStyle=e.c,i.lineWidth=e.s*.05;for(let t of[-.27,.27])i.beginPath(),i.arc(t*e.s,0,e.s*.2,0,ft),i.stroke();i.lineWidth=e.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*e.s,0),i.lineTo(-.1*e.s,.23*e.s),i.lineTo(.17*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.closePath(),i.moveTo(-.1*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.moveTo(.27*e.s,0),i.lineTo(.14*e.s,.32*e.s),i.lineTo(.21*e.s,.35*e.s),i.stroke()}};function xd(i,e,t){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||Oi(o,"#1c1830",.28),l=[...i.name+o].reduce((f,v)=>f*31+v.charCodeAt(0)>>>0,7),d=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(f,v)=>{let b=i.panels[f];if(!b)return;let[E,I,C,P,N,G]=b;a.save(),a.beginPath(),a.rect((E-.005)*t,(I-.005)*t,(C+.01)*t,(P+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(E-N)*t,(I+P+G)*t),v(a,[N-.01,G-.01,C+.02,P+.02],f),a.restore()},u=(f,v)=>f.forEach(b=>m(b,v)),g=(f,v,b,E)=>{a.strokeStyle=E||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let I=5;I>0;I--)a.globalAlpha=b/5,a.lineWidth=v*I/5,a.beginPath(),f.length===4?(a.moveTo(...f[0]),a.bezierCurveTo(...f[1],...f[2],...f[3])):f.forEach((C,P)=>P?a.lineTo(...C):a.moveTo(...C)),a.stroke();a.globalAlpha=1},x=(f,v,b)=>{a.strokeStyle=v||c,a.lineWidth=b||.0016,a.setLineDash([.006,.0032]),a.beginPath(),f.forEach((E,I)=>I?a.lineTo(...E):a.moveTo(...E)),a.stroke(),a.setLineDash([])},R=(f,v,b)=>{a.strokeStyle=b||c,a.lineWidth=v||.002,a.beginPath(),f.forEach((E,I)=>I?a.lineTo(...E):a.moveTo(...E)),a.stroke()},y=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(f=>i.panels[f]),h=[].concat(e.print||[]);for(let f of h)u(f.on||y.filter(v=>v!=="eri"&&v!=="upper"),(v,b,E)=>Xh[f.p](v,b,f,Ay(l+E.length*977+E.charCodeAt(1))));e.sleeve&&m("sleeve",(f,v)=>{f.fillStyle=e.sleeve,f.fillRect(...v)});for(let[f,v]of Object.entries(e.parts||{}))m(f,(b,E)=>{b.fillStyle=v,b.fillRect(...E)});for(let f of e.mark||[])m(f.on,v=>{v.save(),v.translate(f.u,f.v),f.rot&&v.rotate(f.rot),Ey[f.m](v,f),v.restore()});let _=d?.4:1,S=i.name,A=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let f of["front","back"])m(f,()=>{for(let v of[1,-1])g([[v*.215,1.15],[v*.17,1.135],[v*.12,1.11],[v*.07,1.1]],.02,.066*_),g([[v*.21,1.12],[v*.17,1.08],[v*.13,1.02],[v*.115,.95]],.02,.054*_),g([[v*.2,1],[v*.16,.985],[v*.1,.995],[v*.05,.98]],.02,.038*_),g([[v*.13,A+0],[v*.125,A+.06],[v*.14,A+.1],[v*.15,A+.15]],.024,.041*_)});m("sleeve",()=>{for(let f of[-.14,-.02,.1])g([[f,.17],[f+.02,.21],[f-.01,.25],[f+.015,i.hide.arm||.3]],.02,.046*_)})}if(/wide|shorts|runner/.test(S))for(let f of["front","back"])m(f,()=>{for(let v of[1,-1])g([[v*.02,.8],[v*.06,.825],[v*.1,.83],[v*.16,.86]],.022,.066),g([[v*.025,.78],[v*.06,.77],[v*.1,.745],[v*.14,.75]],.02,.05),g([[v*.11,.72],[v*.1,.6],[v*.115,.45],[v*.105,A]],.034,.041)});let T=Yh(o).reduce((f,v)=>f+v,0)<330,M=e.fold?e.fold:T?Oi(o,"#060a1c",.5):Oi(o,"#1b2c5e",.34),p=(f,v,b,E,I=.62)=>{let C=[],P=[];for(let N=0;N<=14;N++){let G=N/14,W=1-G,q=W*W*f[0]+2*W*G*v[0]+G*G*b[0],K=W*W*f[1]+2*W*G*v[1]+G*G*b[1],O=2*W*(v[0]-f[0])+2*G*(b[0]-v[0]),F=2*W*(v[1]-f[1])+2*G*(b[1]-v[1]),z=Math.hypot(O,F)||1,V=E*Math.sin(Math.PI*G**.7)*.5;C.push([q-F/z*V,K+O/z*V]),P.unshift([q+F/z*V*.35,K-O/z*V*.35])}a.fillStyle=M,a.globalAlpha=I,a.beginPath(),[...C,...P].forEach((N,G)=>G?a.lineTo(...N):a.moveTo(...N)),a.fill(),a.globalAlpha=1},w=f=>{f(1),f(-1)};if(S==="slim")for(let f of["front","back"])m(f,()=>w(v=>{let b=v*.072;e.press&&(R([[b+v*.0025,.9],[b+v*.0025,.3]],.0022,e.press+"55"),R([[b,.9],[b,.3]],.0018,M+"66")),R([[v*.2,.98],[v*.2,.18]],.0016,M),x([[v*.1965,.98],[v*.1965,.18]],c,.0012),p([v*.012,.8],[v*.05,.812],[v*.1,.835],.006,.26),v>0?(p([.13,.545],[.1,.52],[.06,.528],.007,.34),p([.035,.7],[.07,.66],[.085,.6],.007,.26)):p([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),p([v*.055,.985],[v*.06,.95],[v*.063,.9],.006);for(let[E,I,C,P]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])p([v*E,I+.012],[v*(E+C)/2,I-.012],[v*C,I+.004],P,.5)}));if(S==="cape"&&e.bind)for(let f of["front","back"])m(f,(v,b)=>{let E=C=>.965-.12*Math.cos(C-.85)-.09*Math.max(0,Math.cos(C-.85))**5;v.fillStyle=e.bind,v.beginPath();let I=[];for(let C=0;C<=160;C++){let P=b[0]+b[2]*C/160,N=f==="front"?P/.24:-Math.sign(P||1)*(Math.PI-Math.abs(P)/.24);I.push([P,E(N)+.011])}v.moveTo(b[0],b[1]),I.forEach(C=>v.lineTo(...C)),v.lineTo(b[0]+b[2],b[1]),v.fill()});if(S==="cape")for(let f of["front","back"])m(f,()=>{for(let[v,b,E]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])p([v*.62,1.27],[v*.92,1.12],[v*1.06,b],E)});if(S==="kachi"&&(m("front",()=>{for(let[f,v,b,E,I]of[[[.085,1.2],[.06,1.1],[-.09,1.012],.012,.42],[[.13,1.13],[.07,1.05],[-.08,1.004],.012,.42],[[.14,1.06],[.06,1.015],[-.075,.998],.009,.36],[[-.13,1.1],[-.125,1.05],[-.11,1.01],.009,.36],[[-.1,.965],[0,.93],[.1,.8],.016,.4],[[-.1,.96],[-.03,.86],[.02,.66],.018,.4],[[-.105,.96],[-.1,.85],[-.07,.6],.014,.34],[[-.12,.96],[-.2,.85],[-.24,.62],.014,.34],[[.17,.95],[.21,.8],[.24,.55],.016,.3]])p(f,v,b,E,I)}),m("back",()=>{for(let[f,v,b,E,I]of[[[-.1,1.2],[-.09,1.1],[-.06,1.01],.01,.34],[[.1,1.2],[.09,1.1],[.05,1.01],.01,.34],[[-.08,.96],[-.12,.8],[-.17,.5],.018,.34],[[.02,.96],[.02,.8],[.05,.42],.018,.34],[[.11,.96],[.15,.8],[.22,.5],.018,.34]])p(f,v,b,E,I)}),m("sash",(f,v)=>{f.strokeStyle=M,f.globalAlpha=.5,f.lineWidth=.0016;for(let b of[.02,.031,.041])f.beginPath(),f.moveTo(v[0],b),f.lineTo(v[0]+v[2],b+.002),f.stroke();f.globalAlpha=1})),S==="strawhat"){let f=v=>{for(let b=0;b<46;b++){let E=b/46;v(E,b)}};m("brim",v=>{f((b,E)=>{let I=.31*b;v.strokeStyle=E%2?"#dfc288":"#efdbae",v.lineWidth=.007,v.beginPath(),v.ellipse(0,0,I+.001,I+.02*b+.001,0,0,ft),v.stroke(),v.strokeStyle="#b58b4c",v.globalAlpha=.55,v.lineWidth=9e-4,v.beginPath(),v.ellipse(0,0,I+.0035,I+.02*b+.0035,0,0,ft),v.stroke(),v.globalAlpha=.4;let C=Math.max(8,Math.round(I*ft/.0075));for(let P=0;P<C;P++){let N=P/C*ft,G=(P+E)%2?1:-1;v.beginPath(),v.moveTo(Math.cos(N)*(I-.003),Math.sin(N)*(I+.02*b-.003)),v.lineTo(Math.cos(N+G*.0035/Math.max(I,.01))*(I+.003),Math.sin(N+G*.0035/Math.max(I,.01))*(I+.02*b+.003)),v.stroke()}v.globalAlpha=1})}),m("crown",(v,b)=>{for(let E=1.48,I=0;E<1.65;E+=.0067,I++){v.fillStyle=I%2?"#dfc288":"#efdbae",v.fillRect(b[0],E,b[2],.0067),v.fillStyle="#b58b4c88",v.fillRect(b[0],E,b[2],9e-4),v.strokeStyle="#b58b4c66",v.lineWidth=9e-4;for(let C=-.45;C<.45;C+=.0075)v.beginPath(),v.moveTo(C,E),v.lineTo(C+(I%2?.0035:-.0035),E+.0067),v.stroke()}})}if(S==="midriff"&&(m("front",()=>{g([[0,1.1],[6e-4,1.07],[-6e-4,1.035],[0,1]],.012,.1,"#b0705c"),g([[0,1.0005],[4e-4,.9985],[0,.9965],[0,.995]],.006,.5,"#8a4a3c")}),m("back",()=>g([[0,1.18],[0,1.1],[0,1.03],[0,.96]],.016,.14,"#b0705c"))),S==="maki"&&(m("front",()=>{for(let[f,v,b,E,I,C]of[[-.1,.96,-.16,.45,.018,.34],[-.03,.96,-.05,.4,.018,.34],[.05,.96,.06,.62,.014,.4],[-.17,.92,-.27,.5,.016,.3],[.09,.965,0,.84,.01,.4],[.09,.97,-.08,.93,.008,.4]])p([f,v],[(f+b)/2,(v+E)/2+.03],[b,E],I,C)}),m("back",()=>{for(let f of[-.13,-.07,-.01,.06,.12])p([f,.96],[f*1.4,.75],[f*2.1,.4],.018,.34)})),S==="bando"&&m("front",()=>w(f=>{for(let[v,b,E]of[[1.185,1.15,.009],[1.155,1.14,.008],[1.12,1.13,.008]])p([f*.13,v],[f*.07,(v+b)/2],[f*.006,b],E,.36)})),S==="kazenuno")for(let f of["back"])m(f,()=>w(v=>{for(let[b,E,I,C,P]of[[.02,1.2,.03,.6,.014],[.06,1.2,.09,.6,.014],[.1,1.15,.16,.62,.014]])p([v*b,E],[v*(b+I)/2,(E+C)/2],[v*I,C],P,.3)}));if(S==="dogi")for(let f of["front","back"])m(f,()=>w(v=>{p([v*.1,.96],[v*.115,.85],[v*.12,.66],.013,.34),p([v*.165,.86],[v*.17,.75],[v*.165,.62],.012,.3)}));if(/^(halter|bando|yback|maki|kumiobi)$/.test(S)&&(m("band",(f,v)=>{f.fillStyle=e.band||o,f.fillRect(...v),e.band2&&(f.fillStyle=e.band2,f.fillRect(v[0],.008,v[2],.0035))}),m("obi",(f,v)=>{for(let b of[.967,.972,.977,.987,.992,.997])R([[v[0],b],[v[0]+v[2],b]],9e-4,c)}),m("end",(f,v)=>{for(let b of[-.009,-.0045,0,.0045,.009])R([[b,v[1]],[b,v[1]+v[3]]],9e-4,c)})),S==="yback"&&e.wing&&u(["front","back"],f=>w(v=>{f.fillStyle=e.wing,f.beginPath(),f.moveTo(v*.2,1.06),f.lineTo(v*.105,1.06),f.quadraticCurveTo(v*.1,1.13,v*.135,1.2),f.lineTo(v*.2,1.24),f.fill(),f.strokeStyle=e.wing2,f.lineWidth=.003,f.beginPath(),f.moveTo(v*.105,1.06),f.quadraticCurveTo(v*.1,1.13,v*.135,1.2),f.stroke()})),S==="handwrap"&&m("cloth",(f,v)=>{f.strokeStyle=c,f.lineWidth=9e-4;for(let b=.4;b<.66;b+=.0085)f.beginPath(),f.moveTo(v[0],b),f.lineTo(v[0]+v[2],b+.012),f.stroke()}),S==="jump"){for(let f of["front","back"])m(f,()=>w(v=>{p([v*.15,1.1],[v*.11,1.06],[v*.09,1],.009,.4),x([[v*.02,1.2],[v*.02,1.2]],c)}));m("front",()=>{R([[0,1.11],[0,.95]],.0022,M),x([[.007,1.11],[.007,.95]],c,.0012),x([[-.007,1.11],[-.007,.95]],c,.0012)}),m("back",()=>R([[0,1.3],[0,.95]],.0016,M)),m("pocket",(f,v)=>{x([[v[0],1.0535],[v[0]+v[2],1.0535]],c,.0011)})}if(S==="bell")for(let f of["front","back"])m(f,()=>w(v=>{let b=v*.078;R([[b,.98],[b+v*.02,.09]],.0016,M+"88"),R([[v*.2,.98],[v*.2,.05]],.0016,M),x([[v*.1965,.98],[v*.1965,.05]],c,.0012);for(let[E,I,C,P,N]of[[.05,.5,.025,.12,.014],[.12,.46,.15,.13,.016],[.085,.4,.09,.14,.012]])p([v*E,I],[v*(E+C)/2,(I+P)/2],[v*C,P],N,.34);p([v*.012,.8],[v*.05,.812],[v*.1,.835],.007,.3),p([v*.12,.55],[v*.08,.53],[v*.04,.545],.007,.32)}));if(S==="shirt"){for(let f of["front","back"])m(f,()=>w(v=>{p([v*.16,1.14],[v*.12,1.1],[v*.09,1.09],.008,.36)}));m("cuff",(f,v)=>{f.fillStyle=Oi(o,"#ffffff",.12),f.fillRect(...v),x([[v[0],.008],[v[0]+v[2],.008]],c,.0012)}),m("sleeve",()=>{for(let f of[-.12,.03,.14])p([f,.27],[f+.015,.23],[f+.05,.215],.008,.36)})}if(/^(muffler|tails)$/.test(S)&&u(["wool","wool2"],(f,v)=>{if(S==="tails"){f.fillStyle=c;for(let b of[-.52,-.545,-.64,-.665])f.fillRect(v[0],b,v[2],.0075);for(let b of[-.022,.004,.024])p([b,0],[b*1.3,-.3],[b*.9,-.6],.006,.4)}else for(let b=-8;b<=8;b++)p([b*.032,.02],[b*.032+.03,.15],[b*.032+.02,.28],.008,.45)}),S==="watch"&&m("face",(f,v)=>{f.fillStyle=e.dial,f.fillRect(...v),f.strokeStyle=e.mark,f.lineCap="round";for(let b=0;b<12;b++){let E=b/12*ft,I=b%3?.0105:.0095;f.lineWidth=b%3?6e-4:.0012,f.beginPath(),f.moveTo(Math.cos(E)*I,.02+Math.sin(E)*I),f.lineTo(Math.cos(E)*.0117,.02+Math.sin(E)*.0117),f.stroke()}f.lineWidth=.0012,f.beginPath(),f.moveTo(0,.02),f.lineTo(.004,.0255),f.moveTo(0,.02),f.lineTo(-.0065,.0225),f.stroke()}),S==="visor"&&e.band2&&m("band",(f,v)=>{f.fillStyle=e.band2,f.fillRect(v[0],1.4985,v[2],.004)}),/^(flow|linenpant)$/.test(S))for(let f of["front","back"])m(f,()=>w(v=>{R([[v*.075,.99],[v*.082,.7],[v*.09,A]],.0016,M+"88");for(let[b,E,I,C,P]of[[.05,.93,.05,.5,.013],[.12,.95,.14,.42,.015],[.03,.62,.045,A+.04,.014],[.17,.7,.18,A+.05,.016]])p([v*b,E],[v*(b+I)/2+v*.008,(E+C)/2],[v*I,C],P,.3)}));if(S==="haori"){for(let f of["front","back"])m(f,()=>w(v=>{for(let[b,E,I,C,P]of[[.1,1.2,.13,.7,.016],[.15,1.1,.24,.5,.02],[.2,.95,.36,.42,.02],[.05,1,.07,.45,.016]])p([v*b,E],[v*(b+I)/2,(E+C)/2-.05],[v*I,C],P,.3)}));m("sleeve",()=>{for(let f of[-.2,-.08,.05,.18])p([f,.17],[f+.02,.28],[f-.01,.42],.012,.3)})}/^(vtop|vback)$/.test(S)&&(m("front",()=>w(f=>{p([f*.14,1.07],[f*.11,1.02],[f*.1,.98],.009,.32),p([f*.05,1.08],[f*.045,1.03],[f*.05,.98],.008,.26)})),m("back",()=>w(f=>{p([f*.14,1.12],[f*.1,1.06],[f*.08,.98],.009,.3)}))),S==="obisash"&&m("sash",(f,v)=>{for(let b=0;b<9;b++){f.fillStyle=b%2?M:Oi(o,"#ffffff",.25),f.globalAlpha=.35,f.beginPath();for(let E=0;E<=60;E++){let I=v[0]+v[2]*E/60;f.lineTo(I,.985+b*.0088+.003*Math.sin(I*22+b*2))}for(let E=60;E>=0;E--){let I=v[0]+v[2]*E/60;f.lineTo(I,.988+b*.0088+.003*Math.sin(I*22+b*2)+.0014*Math.sin(I*40))}f.fill()}f.globalAlpha=1}),S==="basket"&&m("weave",(f,v)=>{for(let E=0,I=v[1];I<v[1]+v[3];I+=.0115,E++)for(let C=0,P=v[0];P<v[0]+v[2];P+=.0115*1.6,C++){let N=(C+E)%2;f.fillStyle=N?o:Oi(o,c,.4),f.fillRect(P,I,.0115*1.6,.0115),f.fillStyle=c,f.globalAlpha=.6,N?(f.fillRect(P,I,.0115*1.6,.0012),f.fillRect(P,I+.0115*.5,.0115*1.6,7e-4)):(f.fillRect(P,I,.0014,.0115),f.fillRect(P+.0115*.8,I,7e-4,.0115)),f.globalAlpha=1}e.band&&(f.fillStyle=e.band,f.fillRect(v[0],-.222,v[2],.024))}),S==="scarf"&&m("silk",(f,v)=>{f.fillStyle=e.c2,f.fillRect(v[0],.0125,v[2],.0022),f.fillRect(v[0],-.0147,v[2],.0022),f.strokeStyle=e.c2,f.lineWidth=.0013;for(let b=v[0];b<v[0]+v[2];b+=.022)for(let E of[.004,.0072])f.beginPath(),f.arc(b,-.004,E,0,Math.PI),f.stroke()});let D=e.stitch===void 0?c:e.stitch;if(i.panels.front&&D&&(u(["front","back"],(f,v)=>{if(!/yukata|vtop|vback/.test(S))for(let b of[.016,.0185])x([[v[0],A+b+(S==="blouse"?.02:0)],[v[0]+v[2],A+b+(S==="blouse"?.02:0)]],D)}),m("sleeve",(f,v)=>{let b=v[1]+v[3]-.04;x([[v[0],b-.016],[v[0]+v[2],b-.016]],D)})),/wide|shorts|runner|slim|flow|linenpant|bell/.test(S)&&(m("front",()=>{R([[0,.99],[0,.8]],.0016),/runner|flow|linenpant/.test(S)||(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let f of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(f*.105,.965),a.quadraticCurveTo(f*.12,.9,f*.2,.885),a.stroke()}),m("back",()=>{if(R([[0,.99],[0,.8]],.0016),!/runner|flow|linenpant/.test(S))for(let f of[1,-1]){let v=f*.095;R([[v-.045,.915],[v+.045,.915],[v+.045,.835],[v,.815],[v-.045,.835],[v-.045,.915]],.0018)}}),e.side&&u(["front","back"],(f,v,b)=>{f.fillStyle=e.side;for(let E of[1,-1])f.fillRect(E>0?.212:-.4,v[1],.188,v[3])}),m("rib",(f,v)=>{f.fillStyle=e.waist||o,f.fillRect(...v),e.cord&&(f.strokeStyle=e.cord,f.lineWidth=.004)})),m("rib",(f,v)=>{e.rib&&(f.fillStyle=e.rib,f.fillRect(...v))}),m("pocket",(f,v)=>{R([[v[0]+.02,v[1]+v[3]-.042],[v[0]+v[2]-.02,v[1]+v[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(f,v)=>{f.fillStyle=e.button||Oi(o,"#ffffff",.6),f.fillRect(...v),f.fillStyle="rgba(30,20,40,.55)";for(let[b,E]of[[-1,-1],[1,1],[-1,1],[1,-1]])f.beginPath(),f.arc(b*.0011,.01+E*.0011,7e-4,0,ft),f.fill()}),S==="yukata"&&(m("front",(f,v)=>g([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>R([[0,.08],[0,1.4]],.0016)),u(["sfront","sback"],(f,v)=>{g([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),g([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(f,v)=>{f.fillStyle=e.eri||o,f.fillRect(...v)}),m("obi",(f,v)=>{f.fillStyle=e.obi,f.fillRect(...v),Xh.stripe(f,v,{w:.0035,g:.027,c:e.obi2}),f.fillStyle=e.obi3||e.obi2,f.fillRect(v[0],1.044,v[2],.009)}),m("knot",(f,v)=>{f.fillStyle=e.obi,f.fillRect(...v),Xh.stripe(f,v,{w:.0035,g:.027,c:e.obi2}),g([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),g([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let f=e.sole||"#f6f3ea",v=i.panels.upper&&(b=>m("upper",(E,I)=>{for(let C of[0,.16])E.save(),E.beginPath(),E.rect(I[0],C?.158:-.02,I[2],C?.2:.178),E.clip(),E.translate(0,C),b(E,I),E.restore()}));m("sole",(b,E)=>{if(b.fillStyle=f,b.fillRect(...E),e.sole2&&(b.fillStyle=e.sole2,b.fillRect(E[0],S==="canvas"?.014:-.02,E[2],S==="canvas"?.004:.027)),S==="espa")for(let I=0;I<90;I++)b.fillStyle=I%2?"#c79a5a":"#e4c48a",b.save(),b.translate(-.15+I*.0037,0),b.transform(1,0,.6,1,0,0),b.fillRect(0,-.02,.0037,.06),b.restore()}),S==="racer"&&v(b=>{b.fillStyle=e.c2,b.beginPath(),b.moveTo(-.11,0),b.lineTo(-.045,0),b.quadraticCurveTo(-.045,.06,-.07,.125),b.lineTo(-.12,.125),b.fill(),b.beginPath(),b.moveTo(.145,0),b.lineTo(.09,0),b.quadraticCurveTo(.098,.028,.08,.08),b.lineTo(.15,.08),b.fill(),b.strokeStyle=e.c3,b.lineWidth=.007,b.lineCap="round";for(let E of[0,.014])b.beginPath(),b.moveTo(-.034+E,.028),b.quadraticCurveTo(.012+E,.034,.036+E,.062),b.stroke()}),S==="hitop"&&(v(b=>{x([[-.045,.02],[-.04,.12]],e.c3||c),x([[.05,.02],[.034,.055],[.03,.125]],e.c3||c),b.fillStyle=e.c2,b.beginPath(),b.moveTo(-.13,0),b.lineTo(-.06,0),b.quadraticCurveTo(-.055,.05,-.085,.075),b.lineTo(-.13,.075),b.fill(),x([[-.062,.02],[-.06,.05],[-.085,.072]],e.c3||c),b.beginPath(),b.moveTo(.097,0),b.quadraticCurveTo(.09,.04,.1,.07),b.lineTo(.17,.07),b.lineTo(.17,0),b.fill(),x([[.094,.02],[.091,.04],[.098,.065]],e.c3||c)}),m("sole",(b,E)=>{b.fillStyle=e.sole,b.fillRect(...E),b.fillStyle=e.sole2,b.fillRect(E[0],.0165,E[2],.0035)}),m("cap",(b,E)=>{b.fillStyle=f,b.fillRect(...E)}),m("lace",(b,E)=>{b.fillStyle=e.lace,b.fillRect(...E)})),S==="canvas"&&v(b=>{x([[-.03,.02],[-.028,.1]],e.c3||c),x([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),b.fillStyle=e.c2||c,b.fillRect(-.105,.05,.022,.06)}),m("cap",(b,E)=>{b.fillStyle=f,b.fillRect(...E)}),m("lace",(b,E)=>{b.fillStyle=e.lace||"#ffffff",b.fillRect(...E)}),S==="wedge"&&m("sole",(b,E)=>{for(let I=0;I<6;I++)for(let C=0;C<95;C++)b.fillStyle=(I+C)%2?"#c79a5a":"#e4c48a",b.save(),b.translate(-.16+C*.0038,-.034+I*.0068),b.transform(1,0,I%2?.5:-.5,1,0,0),b.fillRect(0,0,.0038,.0068),b.restore()}),S==="sport"&&v(b=>{b.fillStyle=e.c2||c,b.fillRect(-.15,.046,.32,.0014),b.fillRect(-.15,.053,.32,.0014)}),m("buckle",(b,E)=>{b.fillStyle=e.metal||"#e6d3a0",b.fillRect(...E)}),m("wood",(b,E)=>{b.fillStyle=e.wood||"#d9b07c",b.fillRect(...E),e.top&&(b.fillStyle=e.top,b.fillRect(E[0],.0065,E[2],.02))}),m("strap",(b,E)=>{if(b.fillStyle=e.strap||"#c8354a",b.fillRect(...E),e.strap2){b.fillStyle=e.strap2;for(let I=0;I<26;I++)b.beginPath(),b.arc(-.1+I*.008,.03+I%2*.004-.002,.0011,0,ft),b.fill()}})}return/legs|ankles/.test(S)&&e.leg&&m("skin",(f,v)=>{let b=e.leg;if(b.p==="dots"){f.fillStyle=b.c;for(let C=0,P=.1;P<.8;P+=.02,C++)for(let N=-.36+C%2*.0125;N<.36;N+=.025)f.beginPath(),f.arc(N,P,.0034,0,ft),f.fill()}let E=.3456,I=C=>{for(let P of[-.18,.18])f.save(),f.beginPath(),f.rect(P-.178,0,.356,.9),f.clip(),f.translate(P,0),C(),f.restore()};if(b.p==="ribs"&&I(()=>{let C=E/36;for(let P=-19;P<=19;P++)f.fillStyle=b.c,f.fillRect((P+.5)*C-C*.2,0,C*.4,.9),f.fillStyle=b.c2,f.fillRect(P*C-C*.14,0,C*.28,.9)}),b.p==="cable"&&I(()=>{let C=E/6,P=.036,N=.0112;for(let G=-3;G<=3;G++){let W=G*C;for(let q of[-.5,-.4,.4,.5])f.fillStyle=b.c,f.fillRect(W+q*C-.0011,0,.0022,.9);f.fillStyle=Oi(o,b.c,.45),f.fillRect(W-N*1.55,0,N*3.1,.9);for(let q=-P;q<.9;q+=P/2)for(let[K,O]of[[.0118,b.c],[.0088,o],[.0036,b.c2]])f.strokeStyle=O,f.lineWidth=K,f.lineCap="round",f.beginPath(),f.moveTo(W-N*.78,q),f.bezierCurveTo(W-N*.78,q+P*.3,W+N*.78,q+P*.22,W+N*.78,q+P*.52),f.stroke()}}),b.p==="net"&&I(()=>{let C=E/34,P=C*1.35;f.strokeStyle=f.fillStyle=b.c,f.lineWidth=b.w||.0014;for(let N=-100;N<40;N++)for(let G of[1,-1])f.beginPath(),f.moveTo(G*N*C,0),f.lineTo(G*(N*C+.9/P*C),.9),f.stroke();for(let N=0;N*P/2<.9;N++)for(let G=-18;G<=18;G++)f.beginPath(),f.arc((G+N%2/2)*C,N*P/2,.0013,0,ft),f.fill()}),b.p==="argyle"&&I(()=>{let C=E/6,P=.098;for(let N=-1;N*P/2<.95;N++)for(let G=-4;G<=4;G++){let W=(G+(N&1)/2)*C,q=N*P/2;f.fillStyle=N&1?b.c:b.c2,f.beginPath(),f.moveTo(W,q-P/2),f.lineTo(W+C/2,q),f.lineTo(W,q+P/2),f.lineTo(W-C/2,q),f.fill()}f.strokeStyle=b.c3,f.lineWidth=.0013,f.setLineDash([.004,.002]);for(let N=-30;N<30;N++)for(let G of[1,-1])f.beginPath(),f.moveTo((N+.25)*C*G,0),f.lineTo((N+.25+.9/P)*C*G,.9),f.stroke();f.setLineDash([])}),b.p==="flora"&&I(()=>{let C=E/4;f.fillStyle=f.strokeStyle=b.c,f.lineCap="round";for(let P=-3;P<=3;P++){let N=P*C,G=(P&1)*.06;f.lineWidth=.0016,f.beginPath();for(let W=0;W<=.9;W+=.006){let q=N+Math.sin((W+G)/.12*ft)*C*.2;W?f.lineTo(q,W):f.moveTo(q,W)}f.stroke();for(let W=-.12+G;W<.95;W+=.06){let q=Math.round((W-G)/.06),K=q%2?1:-1,O=N+K*C*.2;f.save(),f.translate(O+K*.006,W+.03-.03*(q%2,0));for(let F=0;F<5;F++)f.save(),f.rotate(F*ft/5+q),f.beginPath(),f.ellipse(0,.0082,.0046,.0066,0,0,ft),f.fill(),f.restore();f.restore();for(let F of[-1,1])f.save(),f.translate(N-K*C*.12,W+.012*F),f.rotate(K*(.9+.5*F)),f.beginPath(),f.ellipse(0,.007,.0028,.0075,0,0,ft),f.fill(),f.restore()}}}),b.p==="rib"){f.fillStyle=b.c;for(let C=-.36;C<.36;C+=.0125)f.fillRect(C,0,.0036,.9)}if(b.p==="seam"){f.fillStyle=b.c;for(let C of[-.18,.18])f.fillRect(C+Math.sign(C)*.079,0,.007,.9)}if(b.p==="panel"){f.fillStyle=b.c;for(let C of[-1,1])f.beginPath(),f.moveTo(C*.235,.8),f.bezierCurveTo(C*.235,.6,C*.27,.5,C*.25,.3),f.lineTo(C*.262,.1),f.lineTo(C*.285,.1),f.bezierCurveTo(C*.275,.3,C*.3,.5,C*.262,.8),f.fill()}if(b.p==="diamond"){f.strokeStyle=b.c,f.lineWidth=.0016;let C=.03;for(let P=-1.2;P<1.2;P+=C)f.beginPath(),f.moveTo(P,0),f.lineTo(P+.42,.9),f.moveTo(P,0),f.lineTo(P-.42,.9),f.stroke()}}),r}var cs={weave:"poplin"},$r={weave:"jersey"},_n={weave:"linen"},Ry={weave:"denim"};var t3={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...$r,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{..._n,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...$r,c:"#f6f3ea"}],["shorts",{..._n,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{..._n,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...cs,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...Ry,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...$r,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...cs,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...$r,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{..._n,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{..._n,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...cs,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u5927\u304D\u306A\u6C34\u7389\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",print:[{p:"dots",g:.13,w:.026,c:"#fff1c4",on:["front","back"]},{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...cs,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...cs,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{..._n,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...$r,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{..._n,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...cs,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{..._n,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...cs,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var yd={nagi:[{id:"cape",line:34e-5,toon:1,n:"\u96E8\u4E0A\u304C\u308A\u306E\u30B1\u30FC\u30D7",say:"\u5DE6\u306E\u524D\u304C\u9577\u3044\u3001\u306A\u306A\u3081\u306E\u3059\u305D\u3002\u96E8\u306E\u8272\u306E\u3001\u3046\u3059\u3044\u5E03",wear:[["knit",{weave:"none",c:"#343b45",edge:"#20252d",rib:"#343b45",print:[{p:"pin",w:.0022,g:.0085,c:"#2a3039"}]}],["slim",{weave:"denim",amt:.6,c:"#7f92a4",edge:"#4c5e72",waist:"#7f92a4",fold:"#223044",press:"#a9bac8",print:[{p:"dip",c:"#2b3a4b",from:.2,to:.86}]}],["cape",{weave:"none",c:"#a9dbe0",edge:"#6fb3bd",back:"#4d8f9e",gloss:.35,bind:"#2f7c8b",print:[{p:"drops",c:"#e4f7f8",c2:"#5fa9b5",top:1.2,bot:.74}],parts:{cord:"#e23b56"}}],["umbrella",{weave:"none",c:"#e23b56",parts:{wood:"#c79a62",metal:"#dfe5e8",strap:"#b02840"}}]],shoe:["rain",{weave:"none",c:"#f1f5f5",edge:"#b9c9cd",sole:"#2f7c8b",gloss:.5,parts:{lip:"#2f7c8b"}}]}],ren:[{id:"kaze-tomaru",line:34e-5,toon:1,n:"\u6B62\u307E\u308B\u98A8\u306E\u30DE\u30D5\u30E9\u30FC",say:"\u9996\u306B2\u56DE\u307E\u3044\u305F\u8D64\u3044\u30DE\u30D5\u30E9\u30FC\u304C\u3001\u6B62\u307E\u3063\u3066\u3044\u3066\u3082\u5F8C\u308D\u3078\u6D41\u308C\u308B\u3002\u7D3A\u306E\u3064\u306A\u304E\u306B\u3001\u304B\u3089\u3057\u8272\u306E\u30B7\u30E3\u30C4",wear:[["shirt",{weave:"poplin",amt:.4,c:"#d99a3a",back:"#b5772a",edge:"#7a4a18",stitch:null,dim:[1.16,1.02,1.25]}],["jump",{weave:"denim",amt:.6,c:"#2d3856",back:"#232c47",edge:"#5b6a92",stitch:null,fold:"#161d33",parts:{trim:"#3c4a70",snap:"#d8b46a"}}],["bell",{weave:"denim",amt:.6,c:"#2d3856",edge:"#5b6a92",waist:"#2d3856",fold:"#161d33"}],["belt",{weave:"leather",c:"#8a5630",gloss:.25,parts:{buckle:"#d8b46a"}}],["muffler",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}],["tails",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}]],shoe:["hitop",{weave:"leather",c:"#8a5630",edge:"#4f2d16",c2:"#7a4926",lace:"#e8d6b0",sole:"#3a2a22",sole2:"#3a2a22",gloss:.15}]}]},n3=[{id:"nagi-no",who:"kaya",n:"\u51EA\u306E\u30AB\u30B7\u30E5\u30AF\u30FC\u30EB",say:"\u524D\u3067\u91CD\u306D\u3066\u53F3\u306E\u8170\u3067\u7D50\u3076\u3001\u9577\u3044\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u3059\u305D\u306F\u524D\u304C\u77ED\u304F\u3001\u5F8C\u308D\u304C\u9577\u3044",items:"\u9EA6\u308F\u3089\u5E3D\u5B50\u3001\u771F\u73E01\u7C92\u306E\u9996\u98FE\u308A\u3001\u91D1\u306E\u5E73\u3089\u306A\u30B5\u30F3\u30C0\u30EB",band:0,wear:[["kachi",{weave:"poplin",amt:.6,c:"#fbfcfa",edge:"#c9dde4",back:"#cfe6ee",stitch:null,fold:"#a9cbd9",print:[{p:"dip",c:"#a4d8e8",from:.2,to:.95}],parts:{trim:"#d9b25a",sash:"#f3f8f8"}}],["strawhat",{weave:"none",c:"#ead2a0",edge:"#b98f52",parts:{ribbon:"#5fa9c4",tail:"#5fa9c4"}}],["pearl",{weave:"none",c:"#fffaf2",gloss:.6,parts:{chain:"#d9b25a"}}]],shoe:["strappy",{c:"#d9b25a",sole:"#ecd9a8",gloss:.6}]},{id:"yubae",who:"kaya",band:0,n:"\u5915\u6620\u3048\u306EV\u30CD\u30C3\u30AF",say:"\u305D\u3067\u306E\u306A\u3044V\u30CD\u30C3\u30AF\u3068\u3001\u8170\u306E\u9AD8\u3044\u5E83\u3044\u30BA\u30DC\u30F3\u3002\u3046\u3059\u3044\u9577\u3044\u7FBD\u7E54\u308A\u3092\u91CD\u306D\u308B",items:"\u3057\u305A\u304F\u5F62\u306E\u91D1\u306E\u8033\u98FE\u308A\u3001\u7D30\u3044\u9769\u306E\u5E2F\u3001\u7DE8\u3093\u3060\u304B\u3054\u30D0\u30C3\u30B0",wear:[["vtop",{weave:"poplin",amt:.6,c:"#f08a72",back:"#e07c66",edge:"#c65a48",stitch:null,fold:"#b9474a",parts:{trim:"#fbd9b8"}}],["flow",{..._n,amt:.6,c:"#f9c9a8",back:"#eeb48e",edge:"#d99a78",waist:"#f9c9a8",fold:"#d08a62",print:[{p:"dip",c:"#ee9a72",from:.05,to:.55}]}],["haori",{weave:"organza",c:"#f7a58a",alpha:.42,edge:"#e2765c",stitch:null,fold:"#dc6f5a",print:[{p:"dip",c:"#ea7a80",from:.3,to:.95,on:["front","back"]}],parts:{trim:"#0f6b6b"}}],["belt",{weave:"leather",c:"#0f6b6b",gloss:.3,parts:{buckle:"#e6bd58"}}],["hoops",{weave:"none",c:"#e6bd58",gloss:.8}],["basket",{weave:"none",c:"#dcb277",edge:"#8f6233",band:"#0f6b6b",parts:{handle:"#8a5a34"}}]],shoe:["strappy",{c:"#0f6b6b",sole:"#d9b98a",gloss:.3}]},{id:"yoru",who:"kaya",band:0,n:"\u591C\u306E\u6D77\u306E\u30EA\u30CD\u30F3",say:"\u9EBB\u306E\u3001\u4E0A\u4E0B\u304C\u7D9A\u304F\u3064\u306A\u304E\u3002\u80CC\u4E2D\u3092\u5C11\u3057\u958B\u3051\u3001\u5E45\u306E\u5E83\u3044\u5E03\u3067\u8170\u3092\u3057\u3081\u308B",items:"\u7D79\u306E\u30B9\u30AB\u30FC\u30D5\u3001\u9280\u306E\u8155\u8F2A\u3001\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u9EBB\u3072\u3082\u306E\u539A\u5E95\u30B5\u30F3\u30C0\u30EB",wear:[["vback",{..._n,amt:.8,c:"#2b3b63",back:"#26345a",edge:"#141f3d",stitch:null,fold:"#17233f",parts:{trim:"#3c4f7d"}}],["linenpant",{..._n,amt:.8,c:"#2b3b63",edge:"#141f3d",waist:"#2b3b63",fold:"#17233f"}],["obisash",{..._n,amt:.5,c:"#efe6d2",edge:"#c9bb9c",fold:"#b6a684"}],["scarf",{weave:"none",c:"#e9edf2",c2:"#5e76ac",gloss:.5}],["bangle",{weave:"none",c:"#d7dde6",gloss:.9}],["shades",{weave:"none",c:"#2a2f3c",gloss:.7,parts:{lens:"#0c0f18",frame:"#c4ccd8"}}]],shoe:["wedge",{..._n,c:"#efe6d2",gloss:.05}]},{id:"namiuchi",who:"nagi",n:"\u6CE2\u3046\u3061\u304E\u308F\u306E\u30A2\u30B9\u30EA\u30FC\u30C8",say:"\u9996\u3067\u3068\u3081\u308B\u77ED\u3044\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u8170\u306E\u9AD8\u3044\u30BA\u30DC\u30F3\u3002\u80CC\u4E2D\u306F\u3001\u3072\u3082\u304C\u4EA4\u308F\u308B",items:"\u7DE8\u307F\u3072\u3082\u306E\u5E2F\u3001\u30D0\u30A4\u30B6\u30FC\u3001\u9632\u6C34\u306E\u8155\u6642\u8A08\u3001\u8DB3\u9996\u306E\u3072\u3082\u3001\u6C34\u8FBA\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["halter",{weave:"jersey",amt:.6,c:"#f2705a",back:"#d95a48",edge:"#c24a3a",stitch:null,band:"#ffffff",band2:"#0f6b6b",parts:{trim:"#ffffff"}}],["inner",{weave:"jersey",amt:.5,c:"#0f6b6b",edge:"#0a4a4c",waist:"#0f6b6b"}],["surf",{weave:"poplin",amt:.6,c:"#fbfaf5",back:"#e9e6dc",edge:"#c9cfcc",waist:"#f2705a",side:"#f2705a",fold:"#b9c6cc",parts:{trim:"#0f6b6b"}}],["braid",{weave:"none",c:"#ffffff",parts:{a:"#0f6b6b",b:"#fff6e6",c:"#f2b45a"}}],["visor",{weave:"none",c:"#fbfaf5",edge:"#c9cfcc",band2:"#f2705a",parts:{brim:"#f2705a"}}],["watch",{weave:"none",c:"#0f6b6b",gloss:.4,dial:"#12343a",mark:"#ffffff",parts:{strap:"#0f6b6b",case:"#d7dde6"}}],["anklet",{weave:"none",c:"#ffffff",parts:{cord:"#fff6e6",bead:"#0f6b6b"}}]],shoe:["sport",{c:"#0f6b6b",c2:"#f7d9a0",sole:"#f1ede0",sole2:"#f2705a"}]},{id:"kaze",who:"kaya",band:0,n:"\u7802\u306E\u98A8\u306E\u8E0A\u308A\u5B50",say:"\u80A9\u3092\u51FA\u3057\u305F\u5E2F\u306E\u4E0A\u7740\u3068\u3001\u7247\u304C\u308F\u304C\u958B\u304F\u5DFB\u304D\u30B9\u30AB\u30FC\u30C8\u3002\u5185\u304C\u308F\u306B\u3001\u540C\u3058\u8272\u306E\u77ED\u3044\u30BA\u30DC\u30F3\u3092\u306F\u304F",items:"\u98FE\u308A\u7389\u306E\u8170\u3072\u3082\u3001\u91CD\u306D\u305F\u8155\u8F2A\u3001\u65E5\u3088\u3051\u306E\u9577\u3044\u5E03\u3001\u7DE8\u307F\u4E0A\u3052\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["bando",{weave:"poplin",amt:.5,c:"#a8482f",back:"#8f3b26",edge:"#7a2f1e",stitch:null,fold:"#6d2417",band:"#d9a441",parts:{trim:"#d9a441"}}],["inner",{weave:"jersey",amt:.5,c:"#a8482f",edge:"#7a2f1e",waist:"#a8482f"}],["maki",{weave:"poplin",amt:.5,c:"#e2c08e",back:"#cfa872",edge:"#b98d56",stitch:null,fold:"#b07a48",rib:"#a8482f",print:[{p:"dip",c:"#b4573a",from:.24,to:.74}],parts:{trim:"#d9a441"}}],["kazenuno",{weave:"organza",c:"#8fcbe0",alpha:.4,edge:"#4f9db8",stitch:null,fold:"#4f9db8",parts:{trim:"#d9a441"}}],["beads",{weave:"none",c:"#ffffff",gloss:.6,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}],["stack",{weave:"none",c:"#ffffff",gloss:.7,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}]],shoe:["laceup",{c:"#8a4a2c",sole:"#d9b98a",gloss:.2}]},{id:"asageiko",who:"ren",n:"\u671D\u7A3D\u53E4\u306E\u683C\u95D8\u5BB6",say:"\u534A\u305D\u3067\u306E\u9053\u7740\u306E\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u3001\u3072\u3056\u4E0A\u306E\u30BA\u30DC\u30F3\u3002\u4E2D\u306B\u3001\u767D\u3044\u904B\u52D5\u7528\u306E\u4E0A\u7740\u3092\u7740\u308B",items:"\u6731\u306E\u5E2F\u3001\u624B\u3068\u624B\u9996\u306E\u5E03\u3001\u8DB3\u9996\u306E\u30B5\u30DD\u30FC\u30BF\u30FC\u3001\u9AEA\u3092\u307E\u3068\u3081\u308B\u3072\u3082",wear:[["yback",{weave:"jersey",amt:.6,c:"#fbf8f0",back:"#e6e0d2",edge:"#c9c1ae",stitch:null,band:"#fbf8f0",parts:{trim:"#d8452f"}}],["dogigi",{weave:"linen",amt:.9,scale:.8,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",fold:"#b3a583",stitch:null,eri:"#24305a",parts:{eri:"#24305a",trim:"#24305a"}}],["inner",{weave:"jersey",amt:.5,c:"#24305a",edge:"#131b38",waist:"#24305a"}],["dogi",{weave:"linen",amt:.7,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",waist:"#efe6d2",fold:"#b3a583",side:"#24305a",parts:{trim:"#24305a"}}],["kumiobi",{weave:"poplin",amt:.5,c:"#d8452f",edge:"#a92c1c"}],["handwrap",{weave:"linen",amt:.6,c:"#f3ecdc",edge:"#c0b291"}]],shoe:["support",{weave:"jersey",c:"#24305a",gloss:0}]}],Cy=["tee","singlet","camp","over","blouse","dress","yukata","knit","kachi","vtop","vback","halter","bando","yback","dogigi","shirt","jump"],Ly=["skirt","wide","shorts","runner","dress","yukata","slim","kachi","flow","linenpant","inner","bell"];function _d(i){let e=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),t=[];return e.some(n=>Cy.includes(n)&&n!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(n=>Ly.includes(n))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var Iy=/^slim$/,bd=[.941,.69,.643];async function Md(i){let e=await yl(i),t=new DataView(e.buffer).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r={};for(let c of n)r[c.name]={h:c,make(){if(this.g)return this.g;let l=e.slice(s+c.at,s+c.at+c.bin).buffer,d=new Wt,m=c.n,u=0,g=(x,R)=>{let y=new x(l,u,R);return u+=y.byteLength,y};d.setIndex(new Et(g(Uint16Array,c.ni),1));for(let[x,R,y,h]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])d.setAttribute(x,new Et(g(R,m*y),y,!!h));return this.g=d}};let a=c=>{let l=c.geometry,d=l.attributes,m=c.material.uniforms,u=m.map.value.image,g=document.createElement("canvas");g.width=u.width,g.height=u.height;let x=g.getContext("2d",{willReadFrequently:!0});x.drawImage(u,0,0);let R=x.getImageData(0,0,g.width,g.height).data,y=[];for(let h=0;h<d.position.count;h++){if(d.sway.getX(h)>0||Math.hypot(...bd.map((T,M)=>d.shade.getComponent(h,M)-T))>.03)continue;let _=Math.abs(m.uLo.value.x+d.position.getX(h)*m.uSz.value.x),S=m.uLo.value.y+d.position.getY(h)*m.uSz.value.y;if(!(_>.5||S>1.31&&S<1.36&&_<.05))continue;let A=(Math.min(g.height-1,Math.floor(d.uv.getY(h)*g.height))*g.width+Math.min(g.width-1,Math.floor(d.uv.getX(h)*g.width)))*4;y.push([R[A],R[A+1],R[A+2]])}return y.length?(y.sort((h,_)=>h[0]+h[1]+h[2]-_[0]-_[1]-_[2]),y[Math.floor(y.length*.6)].map(h=>h/255)):[.95,.8,.7]};function o(c,l,d){d=d||{};let m=_d(l);if(m.length)throw new Error(l.id+"\uFF1A"+m.join("\u3001"));let u=c.root.children.find($=>$.isMesh&&$.geometry.attributes.shade),g=u.material.uniforms,x=u.geometry,R=d.px||900,y=new tn,h=[],_=a(u),S=new te,A=()=>{if(!g.uSkin)return S.fromArray(_);S.fromArray(_).multiply(g.uSkin.value)};A();let T=l.wear.filter(([,$])=>!($.alpha<1)).map(([$])=>r[$].h.hide),M=Math.max(0,...T.map($=>$.arm||0)),p=g.uFig&&M>=.225,w=c.root.children.filter($=>$.isMesh&&$.geometry.attributes.shade).map($=>{let re=$.geometry,ne=re.attributes,ce=re.index,Ae=ce?ce.count:ne.position.count,Ie=ce?ye=>ce.getX(ye):ye=>ye,X=[],me=(ye,_e)=>l.band===0&&_e>1.4&&Math.hypot(...[.788,.737,.796].map((Ee,be)=>ne.shade.getComponent(ye,be)-Ee))<.012;for(let ye=0;ye<Ae;ye+=3){let _e=Ie(ye),Ee=Math.abs(g.uLo.value.x+ne.position.getX(_e)*g.uSz.value.x),be=g.uLo.value.y+ne.position.getY(_e)*g.uSz.value.y,Be=ne.sway.getX(_e)>0||Math.abs(ne.shade.getZ(_e)-.353)<.004,ue=Math.hypot(...bd.map((Ze,He)=>ne.shade.getComponent(_e,He)-Ze))<.03;me(_e,be)||(Be||be>1.355||ue&&(Ee>(p&&be>1.1?M-.012:.53)||Ee<.075&&be>1.308))&&X.push(_e,Ie(ye+1),Ie(ye+2))}return re.setIndex(X),[re,ce]}),D=Array.from({length:6},()=>new te),f=Array.from({length:6},()=>new te),v={uB:g.uB,uFig:g.uFig||Xf(),uBr:g.uBr,uH:g.uH,uAt:g.uAt,uSway:{value:new te},uHip:{value:new te},uHang:{value:[new te(0,-1,0),new te(0,-1,0)]},uJ:{value:D},uArm:{value:f}},b=(()=>{let $=document.createElement("canvas");$.width=$.height=4;let re=$.getContext("2d");return re.fillStyle="#fff",re.fillRect(0,0,4,4),$})();function E($,re,ne){let ce=r[$];if(!ce)throw new Error("\u670D\u304C\u306A\u3044 "+$);let Ae=ce.make(),Ie=new Mr(re?xd(ce.h,re,Math.min(re.px||R,2048/Math.max(...ce.h.size))):b);Ie.colorSpace=xn,Ie.flipY=!1,Ie.anisotropy=8;let X=l.line&&!(ne.alpha<1)?l.line:0,me=Vh(v,ce.h,Ie,{toon:l.toon,...ne}).concat(X?Vh(v,ce.h,Ie,{...ne,edge:X}):[]),ye=me.map((_e,Ee)=>{let be=new Rt(Ae,_e);return be.frustumCulled=!1,be.renderOrder=ne.alpha<1?20+Ee:0,y.add(be),be});return h.push({name:$,L:ye,t:Ie,g:Ae}),ye}let I=($,re)=>$.forEach(ne=>ne.geometry=re),C=($,re)=>{let ne=r[$],ce=ne.make().clone(),Ae=ce.attributes.position,Ie=ne.h.lo,X=ne.h.hi,me=[];for(let ye=0;ye<ce.index.count;ye+=3){let _e=[0,1,2].map(Ee=>ce.index.getX(ye+Ee));_e.some(Ee=>re(Math.abs(Ie[0]+Ae.getX(Ee)*(X[0]-Ie[0])),Ie[1]+Ae.getY(Ee)*(X[1]-Ie[1])))&&me.push(..._e)}return ce.setIndex(me),ce},P=Math.min(9,...T.map($=>$.leg||9)),N=r[l.shoe[0]].h.hide.foot,G=l.tights,W={weave:"skin",amt:0,tone:S};if(!p){let $=E("arms",null,{...W,sink:.035});M&&I($,C("arms",re=>re>M))}l.wear.some(([$])=>/^(halter|bando|yback)$/.test($))&&E("midriff",{c:"#ffffff"},W);{let $=E("chest",null,{...W,grow:-.0015});M&&I($,C("chest",(re,ne)=>re<.07&&(ne>1.335||!l.wear.some(([ce])=>/^(shirt|crew)$/.test(ce)))))}let q=G?{weave:G.weave||"tights",base:G.c,tone:null,under:S,den:G.den,gloss:G.gloss||0,amt:G.den<.9?.25:.5}:null,K=P>1?.8:P;(!G||G.hem)&&!r[l.shoe[0]].h.hide.shin&&I(E("legs",null,W),C("legs",($,re)=>re<(G?G.hem+.02:K))),G&&I(E("legs",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...q,grow:.0016,lift:.001}),C("legs",($,re)=>re<K&&re>(G.hem||0))),N&&G&&G.foot!==0&&r.ankles&&E("ankles",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...q,grow:.0016,lift:.001}),N||(G&&G.foot!==0?E("feet",{c:G.c},{...q,grow:4e-4}):E("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},W));let O=new Xe(0,-1,0,1),F=new te,z=new Xe(0,-1,0,1),V=new te,j=new te(0,0,1),Q=.745,Z=0,k=$=>l.wear.some(([re])=>re===$),he=l.wear.filter(([$])=>r[$].h.hide.hem),ae=k("skirt"),Y=ae?9:Math.min(9,...he.filter(([$,re])=>$!=="over"&&!(re.alpha<1)).map(([$])=>r[$].h.hide.hem)),le={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026,haori:.052,parka:.03},J={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.026,post:.023,cape:.034,umbrella:.004,strawhat:.004,pearl:.012,kachi:.006,flow:.01,linenpant:.01,basket:.003,hoops:.004,scarf:.004,bangle:.003,shades:.014,obisash:.014,inner:.004,halter:.006,bando:.006,yback:.006,surf:.016,dogi:.008,maki:.016,braid:.022,beads:.022,kumiobi:.016,visor:.004,watch:.003,anklet:.003,stack:.003,handwrap:.004,dogigi:.011,crew:.005,parka:.016,tapered:.008,bellwatch:.004,vest:.014,pack:.02,shirt:.005,jump:.009,bell:.01,muffler:.02,tails:.004,socks:.002},se=k("tails")?Array.from({length:16},()=>new te):null,xe=se&&se.map(()=>new te),we=new te(0,0,1),ge=0;for(let[$,re]of l.wear){let ne=he.some(([Ae])=>Ae===$),ce=ae&&ne&&!(re.alpha<1);E($,re,{stick:$==="umbrella"?O:$==="basket"?z:null,grip:$==="basket"?V:F,aim:$==="basket"?j:$==="tails"?we:null,rope:$==="tails"?se:null,back:re.back,dim:re.dim,ink:$==="parka"?.006:0,lift:J[$]?J[$]:re.alpha<1?.045:$==="over"?.013:ne?.009:ae?.014:.004,strap:$==="parka"?.03:$==="jump"?.012:$==="yback"&&k("dogigi")?.003:$==="singlet"||$==="dress"||$==="knit"?.034:/^(kachi|vtop|vback)$/.test($)?.02:/^(halter|yback)$/.test($)?.012:0,weave:re.weave,base:re.c,alpha:re.alpha,gloss:re.gloss,amt:re.amt,scale:re.scale,pad:ce?0:le[$],drape:ne?[1.5,0]:null,toon:$==="maki"?.05:/^(flow|linenpant|surf|dogi|inner)$/.test($)?.3:l.toon&&Iy.test($)?.45:l.toon,cape:$==="cape"?.043:0,dent:/^(cape|umbrella|strawhat|pearl|hoops|scarf|bangle|basket|shades|surf|dogi|braid|beads|kumiobi|visor|watch|anklet|stack|handwrap|bellwatch|socks|muffler|tails|pack)$/.test($)?0:$==="maki"?.026:$==="singlet"||$==="dress"||$==="kachi"||$==="vtop"||$==="vback"||$==="knit"?.05:$==="parka"?.064:.046,tuck:ce?[.985,.19]:null,clip:$==="inner"?[-9,k("maki")?.94:.87]:ce?[.978,9]:!ne&&!/^(kumiobi|yback|handwrap|crew|bellwatch|socks|shirt|pack)$/.test($)&&Y<9&&!(re.alpha<1)?[-9,Y+(k("parka")?.012:.03)]:null}).forEach(Ae=>{$!=="over"&&ne&&k("over")&&(Ae.geometry=C($,(Ie,X)=>Ie<(X>1?.1:.15)))})}{let[$,re]=l.shoe;E($,re,{lift:.003,fine:r[$].h.panels.upper,weave:re.weave||($==="strappy"?"leather":$==="geta"?"wood":$==="canvas"?"poplin":"none"),gloss:re.gloss==null?.06:re.gloss})}c.root.add(y);let De=r[l.shoe[0]].h.lift*g.uH.value,Le=$=>({p:$.clone(),v:new te}),Re=Le(new te),ie=[Le(new te(0,-1,0)),Le(new te(0,-1,0))],Te=new te,U=new te,de=new te,Fe=new te,Ne=!0,Se=($,re,ne,ce)=>{for(let Ae=0,Ie=Math.max(1,Math.ceil(ce/.008)),X=ce/Ie;Ae<Ie;Ae++)$.v.addScaledVector(Te.copy(U).sub($.p).multiplyScalar(re).addScaledVector($.v,-ne),X),$.p.addScaledVector($.v,X)},st=($,re)=>(re.copy(c.bone($)).sub(g.uAt.value).divideScalar(g.uH.value),re),Ye=[[.07,1.288,-.1],[.058,1.284,-.103]],ze=.1,H=new te,L=new te;function oe($,re,ne,ce,Ae){we.set(ne,0,ce);let Ie=(ye,_e)=>{let[Ee,be,Be]=Ye[ye],ue=9;return _e.set(re[ue].x*Ee+re[ue].y*be+re[ue].z*Be+re[ue].w,re[ue+1].x*Ee+re[ue+1].y*be+re[ue+1].z*Be+re[ue+1].w,re[ue+2].x*Ee+re[ue+2].y*be+re[ue+2].z*Be+re[ue+2].w)},X=Ne?160:Math.max(1,Math.ceil(Math.min($,.05)/.008)),me=Ne?.01:Math.min($,.05)/X;for(let ye=0;ye<X;ye++){ge+=me;for(let _e=0;_e<2;_e++){let Ee=_e*8;if(Ie(_e,H),Ne&&!ye)for(let be=0;be<8;be++)se[Ee+be].copy(H),se[Ee+be].x-=ne*be*.05,se[Ee+be].z-=ce*be*.05,se[Ee+be].y-=be*.08,xe[Ee+be].set(0,0,0);se[Ee].copy(H);for(let be=1;be<8;be++){let Be=se[Ee+be],ue=xe[Ee+be],Ze=.8+.2*Math.sin(ge*.9+_e),He=1.55*Ze+Ae*1.15,Ue=(.35+Ae*.22)*be/7,We=Math.sin(ge*(3.1+Ae*.8)-be*.95+_e*1.3)*Ue,at=Math.sin(ge*(3.9+Ae*.9)-be*1.1+_e*2.1)*Ue*.8,Pt=.35-.5*_e;L.set(-ne*He+ce*(We+Pt),at+.12*Ae,-ce*He-ne*(We+Pt)).sub(ue).multiplyScalar(3.2),L.y-=6.2,ue.addScaledVector(L,me),L.copy(Be),Be.addScaledVector(ue,me),xe[Ee+be]._x0=L.x,ue._y0=L.y,ue._z0=L.z}for(let be=0;be<6;be++)for(let Be=1;Be<8;Be++){let ue=se[Ee+Be-1],Ze=se[Ee+Be];L.copy(Ze).sub(ue);let He=L.length()||1e-4,Ue=(He-ze)/He;Be===1?Ze.addScaledVector(L,-Ue):(ue.addScaledVector(L,Ue*.5),Ze.addScaledVector(L,-Ue*.5))}for(let be=1;be<8;be++){let Be=se[Ee+be],ue=xe[Ee+be],Ze=Be.y>1?0:1,He=Ze?v.uHip.value.x:H.x*.2+v.uHip.value.x*.8,Ue=v.uHip.value.z,We=-((Be.x-He)*ne+(Be.z-Ue)*ce),at=(Be.y>1.02?.115:.155)+.012*_e;We<at&&Be.y>.42&&(Be.x-=ne*(at-We)*.6,Be.z-=ce*(at-We)*.6),Be.y<.05&&(Be.y=.05),ue.set((Be.x-ue._x0)/me,(Be.y-ue._y0)/me,(Be.z-ue._z0)/me).clampLength(0,8)}}}}function Ce($,re){re=re||{},A();let ne=re.yaw||0,ce=re.v||0,Ae=g.uB.value,Ie=Math.sin(ne),X=Math.cos(ne);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((ye,_e)=>st(ye,D[_e])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((ye,_e)=>st(ye,f[_e]));{let ye=f[4],_e=f[5];F.copy(_e).addScaledVector(Te.copy(_e).sub(ye).normalize(),.075);let Ee=Math.min(1,(F.y+De/g.uH.value)/Q),be=Math.sqrt(1-Ee*Ee),Be=Math.cos(ne),ue=Math.sin(ne);Te.set((-.8*Be+.6*ue)*be,-Ee,(.8*ue+.6*Be)*be);let Ze=Math.max(0,Math.min(1,(ce-.8)/1.2));Z+=(Ze-Z)*(Ne?1:1-Math.exp(-$/.18));let He=.42*Math.max(0,Math.min(1,((_e.x-(D[0].x+D[3].x)/2)*Ie+(_e.z-(D[0].z+D[3].z)/2)*X)/.2));Te.lerp(U.set(-Ie*He-Be*.08,-.9,-X*He+ue*.08),Z).normalize(),O.set(Te.x,Te.y,Te.z,1),F.addScaledVector(Te,-.035*Z),F.x-=Be*.02*Z,F.z+=ue*.02*Z}if(re.hold){let _e=(Ee,be,Be,ue,Ze)=>Ze.set(Ae[51].x*Ee+Ae[51].y*be+Ae[51].z*Be+Ae[51].w*ue,Ae[52].x*Ee+Ae[52].y*be+Ae[52].z*Be+Ae[52].w*ue,Ae[53].x*Ee+Ae[53].y*be+Ae[53].z*Be+Ae[53].w*ue);_e(-.6125,1.2475,-.025,1,F),_e(0,0,-1,0,Te).normalize(),Te.y-=.7*(1-.6*Z),Te.normalize(),O.set(Te.x,Te.y,Te.z,1),F.addScaledVector(Te,-.03*Z)}{let ye=f[1],_e=f[2],Ee=Math.sin(ne),be=Math.cos(ne),Be=Math.min(1,ce/5);V.copy(_e).addScaledVector(Te.copy(_e).sub(ye).normalize(),.078),V.x+=be*.012,V.z-=Ee*.012,Te.set(be*(.1+.16*Be)-Ie*.24*Be,-1,-Ee*(.1+.16*Be)-X*.24*Be).normalize(),z.set(Te.x,Te.y,Te.z,1),j.set(Ie,0,X)}se&&(Ne||$>0)&&oe($,Ae,Ie,X,ce),v.uHip.value.copy(D[0]).add(D[3]).multiplyScalar(.5);let me=v.uHip.value;Ne&&de.copy(me),Fe.copy(me).sub(de).divideScalar(Math.max($,.001)),de.copy(me),U.set(-Ie*Math.min(.09,ce*.017)-Fe.x*.05,-Math.max(-.4,Math.min(.4,Fe.y))*.05,-X*Math.min(.09,ce*.017)-Fe.z*.05),Ne&&(Re.p.copy(U),Re.v.set(0,0,0)),Se(Re,90,11,Math.min($,.05)),v.uSway.value.copy(Re.p),[["left",1],["right",-1]].forEach(([,ye],_e)=>{let Ee=(_e?15:7)*3;U.set(-Ae[Ee].y,-Ae[Ee+1].y,-Ae[Ee+2].y).multiplyScalar(.22);let be=Math.max(0,-Ae[Ee+1].x*ye),Be=.3+.55*be+ce*.05,ue=.16+.1*be;U.x+=Math.cos(ne)*ye*ue-Ie*Be,U.z+=-Math.sin(ne)*ye*ue-X*Be,U.y-=1,U.normalize(),Ne&&(ie[_e].p.copy(U),ie[_e].v.set(0,0,0)),Se(ie[_e],70,9,Math.min($,.05)),v.uHang.value[_e].copy(ie[_e].p)}),Ne=!1}return{root:y,step:Ce,off:()=>{c.root.remove(y);for(let[$,re]of w)$.setIndex(re);for(let $ of h){$.t.dispose();for(let re of $.L)re.material.dispose(),re.geometry!==$.g&&re.geometry.dispose()}},lift:De,reset(){Ne=!0},tris:h.reduce(($,re)=>$+re.L[0].geometry.index.count/3,0)+x.index.count/3,draws:h.reduce(($,re)=>$+re.L.length,1),skin:S,U:v,made:h}}return{dress:o,items:r}}var xt=i=>document.getElementById(i),qh=(i,e,t)=>Math.max(e,Math.min(t,i)),zi=new URLSearchParams(location.search),ea=i=>Object.entries(i).map(([e,t])=>[e,t.name||t.n,t.say||""]),nr={skin:[["","\u3082\u3068\u306E\u808C",""],...ea(jr)],lens:ea(Nl),set:ea(Ks),care:[...ea(xi),["all","\u305C\u3093\u3076","\u4E0A\u306E\u54C1\u3092\u3001\u5168\u90E8\u4F7F\u3063\u305F\u6642"]]};for(let i in Cn)nr[i]=[["","\u3064\u3051\u306A\u3044",""],...ea(Cn[i].of)];var Ad=[["set","\u3072\u3068\u305D\u308D\u3044"],...Object.keys(Cn).filter(i=>!Cn[i].wait).map(i=>[i,Cn[i].n])],Py={make:"\u5316\u7CA7",care:"\u624B\u5165\u308C",skin:"\u808C",lens:"\u30B3\u30F3\u30BF\u30AF\u30C8"},Td={face:[-.22,.02,1,0,.86],eye:[-.12,.02,2,.002,1],lip:[.12,.02,2,-.05,.6],body:[-.5,.03,0,0,1]},Dy={lid:"eye",line:"eye",lash:"eye",brow:"eye",lip:"lip",warm:"eye",lens:"eye"},Fy={day:[[.5,.46,.38],[.66,.7,.76],[.5,.5,.48]],dusk:[[.62,.38,.22],[.5,.48,.62],[.42,.36,.36]],cloud:[[.14,.14,.14],[.8,.84,.88],[.6,.62,.64]]},Ed=(i,e)=>nr[i].some(([t])=>t===e),Vl=(i,e)=>Ed(i,zi.get(i))?zi.get(i):e,Pe={tab:Py[zi.get("tab")]?zi.get("tab"):"make",kind:Ad.some(([i])=>i===zi.get("kind"))?zi.get("kind"):"set",skin:Vl("skin",""),lens:Vl("lens","none"),set:Vl("set","after"),sel:{},care:Vl("care","lotion"),hour:3,before:!1,light:"day",yaw:-.22,pitch:.02,near:1,dy:0,zoom:.86,to:null};Object.assign(Pe.sel,Ks[Pe.set].of);for(let i in Cn)Ed(i,zi.get(i))&&(Pe.sel[i]=zi.get(i));var bn=null,wd=0,Qh=0,tr=new il({canvas:xt("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Rd=new gr,hs=new $t(24,1,.02,60);tr.setClearColor(0,0);hs.layers.enable(1);Nt.uBg.value.setRGB(.9,.95,.97);Nt.uTop.value.setRGB(.8,.9,.96);Nt.uFog.value=0;Nt.uDay.value=1;Nt.uKeep.value=0;Nt.uSun.value.set(.5,.72,.62).normalize();var jh=()=>{let i=Fy[Pe.light];Nt.uSunC.value.set(...i[0]),Nt.uSkyC.value.set(...i[1]),Nt.uGndC.value.set(...i[2]),xt("stage").dataset.light=Pe.light},ta=()=>Pe.tab==="make"?Pe.kind:Pe.tab,Cd=(i=ta())=>Cn[i]?Pe.sel[i]||"":Pe[i],By=(i,e)=>{let t=Lh(Ch),n=i==="sun"?1:0;if(i==="all")for(let s in xi)t.use(s);else i&&t.use(i);return t.step(e,n).now()};function us(){if(!bn)return;bn.skin(Pe.skin),bn.lens(Pe.lens);let i=ta(),e={...Pe.sel};Pe.tab==="care"?e={}:Pe.before&&(i==="set"?e={}:delete e[i]),bn.cosme(e),bn.care(Pe.tab!=="care"?{}:Pe.before?Lh(Ch).step(Pe.hour,Pe.care==="sun"?1:0).now():By(Pe.care,Pe.hour))}var Jh=i=>{wd+=i,bn.set({mode:"run",hold:!0,x:0,y:bn.w.lift,z:0,yaw:0,v:0,vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},wd,i),bn.w.step(i,{v:0,yaw:0,hold:1})};function Kh(){let i=xt("stage").clientWidth,e=xt("stage").clientHeight,t=Math.min(2,devicePixelRatio||1);if((tr.domElement.width!==Math.floor(i*t)||tr.domElement.height!==Math.floor(e*t))&&(tr.setPixelRatio(t),tr.setSize(i,e,!1),Nt.uRes.value.set(i/2,e/2),Nt.uPx.value=.62),!bn)return;let n=i/e,s=bn.head(),r=Math.min(1,Pe.near),a=Math.max(0,Pe.near-1),o=.8*(1-r)+(s.y+.02+.025*a)*r+Pe.dy,c=Math.max(1.86*(1-r)+(.38-.27*a)*r,(1.02*(1-r)+(.32-.16*a)*r)/n),l=c/2/Math.tan(hs.fov*Math.PI/360)*Pe.zoom+.2*(1-r),d=Math.cos(Pe.pitch),m=s.x*r,u=s.z*r;hs.aspect=n,hs.position.set(m+Math.sin(Pe.yaw)*d*l,o+Math.sin(Pe.pitch)*l,u+Math.cos(Pe.yaw)*d*l),hs.lookAt(m,o,u),hs.updateProjectionMatrix(),tr.render(Rd,hs)}function fs(){let i=ta(),e=nr[i],t=e.findIndex(([r])=>r===Cd(i)),n=Pe.tab==="care";for(let r of xt("tabs").children)r.setAttribute("aria-selected",r.dataset.v===Pe.tab);xt("kinds").hidden=Pe.tab!=="make";for(let r of xt("kinds").children){let a=r.dataset.v;r.setAttribute("aria-pressed",a===Pe.kind),r.classList.toggle("on",a!=="set"&&!!Pe.sel[a])}xt("what").textContent=t<0?"\u81EA\u5206\u3067\u5408\u308F\u305B\u305F\u5316\u7CA7":e[t][1],xt("say").textContent=t<0?"":e[t][2],xt("nth").textContent=t<0?"":`${t+1} / ${e.length}`,xt("ba").hidden=!(Pe.tab==="make"||n);for(let r of xt("ba").children)r.setAttribute("aria-pressed",r.dataset.v==="1"===Pe.before);xt("time").hidden=!n,xt("hour").value=Pe.hour,xt("hn").textContent=Pe.care==="sun"?`\u65E5\u306A\u305F\u3067 ${Pe.hour}\u6642\u9593`:`\u4F7F\u3063\u3066\u304B\u3089 ${Pe.hour}\u6642\u9593`,xt("fict").hidden=!(Pe.tab==="make"||n);let s=new URLSearchParams;if(Pe.skin&&s.set("skin",Pe.skin),Pe.lens!=="none"&&s.set("lens",Pe.lens),Pe.tab!=="make"&&s.set("tab",Pe.tab),n&&s.set("care",Pe.care),Pe.tab==="make"){Pe.kind!=="set"&&s.set("kind",Pe.kind),Pe.set&&s.set("set",Pe.set);let r=Ks[Pe.set]?Ks[Pe.set].of:{};for(let a in Cn)(Pe.sel[a]||"")!==(r[a]||"")&&s.set(a,Pe.sel[a]||"")}history.replaceState(null,"",s.size?"?"+s:location.pathname)}function Wl(i){let e=ta(),t=nr[e],n=t.findIndex(([r])=>r===Cd(e)),s=t[(Math.max(n,0)+i+t.length)%t.length][0];Pe.before=!1,Cn[e]?s?Pe.sel[e]=s:delete Pe.sel[e]:Pe[e]=s,e==="set"&&(Pe.sel={...Ks[s].of}),e==="care"&&(Pe.hour=s==="sun"?6:3,Xl()),us(),fs()}var Ld=i=>{Pe.to=Td[i];for(let e of xt("views").children)e.dataset.v&&e.setAttribute("aria-pressed",e.dataset.v===i)},Xl=()=>Ld(Dy[Pe.tab==="care"?Pe.care:ta()]||"face");for(let[i,e]of Ad){let t=document.createElement("button");t.dataset.v=i,t.textContent=e,xt("kinds").append(t)}xt("kinds").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.kind=e.dataset.v,Pe.before=!1,Cn[Pe.kind]&&!Pe.sel[Pe.kind]&&(Pe.sel[Pe.kind]=nr[Pe.kind][1][0]),e.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),us(),fs(),Xl())});xt("ba").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.before=e.dataset.v==="1",us(),fs())});xt("hour").addEventListener("input",()=>{Pe.hour=+xt("hour").value,us(),fs()});xt("prev").addEventListener("click",()=>Wl(-1));xt("next").addEventListener("click",()=>Wl(1));xt("tabs").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.tab=e.dataset.v,Pe.before=!1,us(),fs(),Xl())});var Sd={day:"\u6674\u308C",dusk:"\u5915\u65B9",cloud:"\u304F\u3082\u308A"};xt("views").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;if(e.dataset.v)return Ld(e.dataset.v);let t=Object.keys(Sd);Pe.light=t[(t.indexOf(Pe.light)+1)%t.length],xt("sun").textContent=Sd[Pe.light],jh()});{let i=xt("cv"),e=new Map,t=0;i.addEventListener("pointerdown",n=>{i.setPointerCapture(n.pointerId),e.set(n.pointerId,[n.clientX,n.clientY]),t=0,Pe.to=null}),i.addEventListener("pointermove",n=>{let s=e.get(n.pointerId);if(s&&(e.size===1&&(Pe.yaw-=(n.clientX-s[0])*.008,Pe.pitch=qh(Pe.pitch+(n.clientY-s[1])*.004,-.3,.7)),s[0]=n.clientX,s[1]=n.clientY,e.size===2)){let[r,a]=[...e.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);t&&(Pe.zoom=qh(Pe.zoom*t/o,.3,1.8)),t=o}});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{e.delete(s.pointerId),t=0});i.addEventListener("wheel",n=>{n.preventDefault(),Pe.zoom=qh(Pe.zoom*Math.exp(n.deltaY*.001),.3,1.8)},{passive:!1}),addEventListener("keydown",n=>{n.target.id!=="hour"&&(n.key==="ArrowLeft"?Wl(-1):n.key==="ArrowRight"&&Wl(1))})}function Id(i){Pe.still||requestAnimationFrame(Id);let e=Math.min(.05,(i-Qh)/1e3||0);if(Qh=i,!(document.hidden||!bn)){if(Pe.to){let t=1-Math.exp(-e*8),[n,s,r,a,o]=Pe.to;Pe.yaw+=(n-Pe.yaw)*t,Pe.pitch+=(s-Pe.pitch)*t,Pe.near+=(r-Pe.near)*t,Pe.dy+=(a-Pe.dy)*t,Pe.zoom+=(o-Pe.zoom)*t}Jh(e),Kh()}}window.__h={st:Pe,step:Jh,draw:Kh,wear:us,show:fs,light:jh,VIEW:Td,LIST:nr,get now(){return bn}};Pe.care==="sun"&&(Pe.hour=6);jh();fs();Xl();{let i=xt("kinds").querySelector("[aria-pressed=true]");i&&i.scrollIntoView({inline:"center",block:"nearest"})}[Pe.yaw,Pe.pitch,Pe.near,Pe.dy,Pe.zoom]=Pe.to;(async()=>{let[i,e]=await Promise.all([vd("cast.pk.bin?v=17"),Md("wear-hero.pk.bin?v=3")]),t=i.make("nagi");t.look.uInk.value.setRGB(.14,.2,.29),t.look.uTint.value=1,t.look.uMus.value=0,t.w=e.dress(t,yd.nagi.at(-1),{px:innerWidth<800?700:900}),bn=t,Rd.add(t.root),us();for(let n=0;n<90;n++)Jh(1/60);xt("msg").hidden=!0,Kh(),requestAnimationFrame(n=>{Qh=n,Id(n)})})().catch(i=>{console.error(i),xt("msg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
