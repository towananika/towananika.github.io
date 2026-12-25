// 体と、いつもの運動着の形を、輪切りの表から作る。1つの面でなめらかにつながり、影とふちの線がきれいに出る
// 脚の表のもと：AIST 1991-92 の日本の若い大人の女性の実測（ひざは前後÷横 1.13、ふくらはぎ 1.01、足首 1.33。ふくらはぎの最大は、ひざの皿から内くるぶしまでの上から約41%）
(()=>{
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)};
// 表を、なめらかな曲線で読む
const tab=(T,y)=>{let i=0;while(i<T.length-2&&y>T[i+1][0])i++;const g=n=>T[cl(n,0,T.length-1)],A=g(i),B=g(i+1),h=B[0]-A[0]||1,t=cl((y-A[0])/h),P=g(i-1),Q=g(i+2);return A.slice(1).map((a,k)=>{k++;const b=B[k],d=(b-a)/h,m=(U,V)=>U===V?d:(V[k]-U[k])/(V[0]-U[0]||1),lim=(s)=>s*d<=0?0:Math.abs(s)>3*Math.abs(d)?3*d:s,m0=i?lim(m(P,B)):d,m1=i+2<T.length?lim(m(A,Q)):d,t2=t*t,t3=t2*t;return a*(2*t3-3*t2+1)+b*(3*t2-2*t3)+h*(m0*(t3-2*t2+t)+m1*(t3-t2))})};
// 4つの向きの長さから、輪を作る。a＝0 が前、90° が外。e＝角ばり（2＝だ円）
const oval=(inn,out,bk,fr,a,e=2)=>{const s=Math.sin(a),c=Math.cos(a),f=(v)=>Math.sign(v)*Math.pow(Math.abs(v),2/e);return [f(s)*(s>0?out:inn),f(c)*(c>0?fr:bk)]};
const bone=y=>y<.515?-.032+.025*(y-.101)/.414:-.007+.007*(y-.515)/.353;
const TAU=Math.PI*2,range=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
// 高さ, 内, 外, 後ろ, 前（mm）
const LEG=[[.07,29,30,46,44],[.105,29.5,29.5,43,34],[.145,26.5,27,43,27],[.18,27.5,28.5,46.5,26],[.22,31,32.5,53,26.5],[.26,37,38,61,28],[.30,43.5,44.5,69,30],[.34,48.5,50,74.5,32],[.37,49.5,52.5,75.5,34],[.40,47.5,52.5,73,36],[.43,45,50,67.5,38.5],[.46,44,47.5,61,42],[.49,46,47,56,47.5],[.515,48,48,54.5,50],[.54,48.5,49,56,50],[.57,51,52,60,51],[.61,55.5,58,65,55.5],[.65,60.5,64,70,61],[.70,66,70,75,67]];
// 筋肉の起伏（src/toon.js の LEGS と同じ表）
const LEGS=[[-138, 36, 0.350, 0.070, 0.045, 9], [146, 32, 0.388, 0.055, 0.045, 8], [92, 22, 0.285, 0.10, 0.06, 4], [-100, 20, 0.255, 0.06, 0.05, 4], [38, 24, 0.375, 0.05, 0.10, 5], [0, 27, 0.508, 0.022, 0.020, 5], [0, 17, 0.452, 0.012, 0.018, 3], [-46, 26, 0.572, 0.045, 0.026, 9], [54, 28, 0.640, 0.085, 0.055, 7], [4, 26, 0.680, 0.10, 0.085, 6], [150, 26, 0.625, 0.09, 0.08, 6], [-150, 26, 0.620, 0.09, 0.08, 6], [180, 12, 0.372, 0.055, 0.035, -4], [100, 9, 0.610, 0.10, 0.09, -3]];
const ARM=[[.14,36,38,38,38],[.19,36,38.5,38,38],[.23,34.5,37.5,37.5,37],[.27,31.5,34,35.5,35],[.31,28.5,30,32.5,32],[.335,28.5,29.5,32.5,32.5],[.37,30.5,31.5,34.5,34],[.41,28.5,29.5,32.5,32],[.45,24.5,25.5,28.5,28],[.49,20,21,25,24],[.53,17.5,15.5,23.5,22.5]];
// 運動ぐつ：前後の輪切りから。z＝かかとから、つま先へ
const FOOT=[[-.090,10,10,60],[-.086,23,23,84],[-.075,31,31,93],[-.050,35,35.5,94],[-.025,36,36.5,93],[0,35.5,36.5,89],[.020,35.5,37.5,80],[.040,37,40,69],[.060,39,42.5,59],[.080,38.5,42.5,51],[.098,35,39,46],[.113,28.5,32.5,41],[.124,20,24,36],[.131,9,11,30]];
const wF=z=>{const t=sm(.045,.085,z);return {12:1-t,13:t}},toe=z=>.009*Math.pow(Math.max(0,(z-.065)/.066),2);
// 輪のならびの両はしを、まん中へ寄せた輪でふさぐ
const cap=R=>{for(const [r,add] of [[R[0],'unshift'],[R[R.length-1],'push']]){const c=[0,1,2].map(d=>r.reduce((s,v)=>s+v.p[d],0)/r.length);R[add](r.map(v=>({p:v.p.map((x,d)=>c[d]+(x-c[d])*.02),w:v.w})))}};
function shoe(loft){const m=.001,zs=[-.090,-.0875,-.083,-.074,-.062,-.045,-.025,-.008,.004,.013,.022,.031,.040,.052,.065,.080,.094,.106,.115,.123,.128,.131],cx=.078,A=17,B=3;
 // 上の部分。横に、ななめの線を2本
 const U=zs.map(z=>{const [i,o,h]=tab(FOOT,z),y0=.016+toe(z);return [...Array(A).keys()].map(k=>{const a=k/(A-1)*Math.PI,c=Math.cos(a),s=Math.sin(a),e=2/(2.5+4*(1-sm(-.012,.03,z))),x=Math.sign(c)*Math.pow(Math.abs(c),e)*(c>0?o:i),lean=.80+.20*(1-s)+.12*(1-sm(-.012,.03,z))*s;return {p:[cx+x*lean*m,y0+Math.pow(s,e)*(h*m-y0),z],w:wF(z)}}).concat([...Array(B).keys()].map(k=>({p:[cx+(-i+(i+o)*(k+1)/(B+1))*.9*m,y0,z],w:wF(z)})))});cap(U);U.good=20;
 loft('shoe',U,(i,j)=>{const side=j<=5?j:j>=10&&j<16?15-j:-1;if(side<0)return 'shoe';return side>0&&(i===10||i===12)?'trim':'shoe'},1);
 // 底
 const S=zs.map(z=>{const [i,o]=tab(FOOT,z),t=toe(z),q=[[1,.0],[1.0,.010],[1,.021],[.93,.0245],[0,.0245],[-.93,.0245],[-1,.021],[-1,.010],[-1,0],[-.5,-.0005],[.5,-.0005]];return q.map(([x,y])=>({p:[cx+x*((x>0?o:i)+2.6)*m,Math.max(0,y+t),z+(z>.12?.002:z<-.083?-.002:0)],w:wF(z)}))});cap(S);loft('sole',S,()=>'sole',1);
 // はき口と、ひも
 {const R=[...Array(20).keys()].map(k=>{const a=k/20*TAU,x=Math.sin(a)*33.5*m,z=-.036+Math.cos(a)*43.5*m,y=.0905-.003*Math.max(0,Math.cos(a))+.002*Math.max(0,-Math.cos(a));return [0,1,2,3,4,5].map(q=>{const b=q/6*TAU;return {p:[cx+x*(1+.09*Math.cos(b)),y+.0045*Math.sin(b),z+(z+.034)*.09*Math.cos(b)],w:{12:1}}})});R.push(R[0]);R.good=0;loft('collar',R,()=>'shoeD',1)}
 for(const z of [.012,.025,.038,.051]){const [i,o,h]=tab(FOOT,z),sl=(tab(FOOT,z+.004)[2]-tab(FOOT,z-.004)[2])/8;const R=[-15,-9,-3,3,9,15].map((x,n)=>{const y=h-Math.pow(Math.abs(x)/40,2.5)*22+(n%5?1.8:-2.5);return [[-2.6,-1.6],[-2.2,1.2],[2.2,1.2],[2.6,-1.6]].map(([dz,dy])=>({p:[cx+(x+1)*m,(y+dy+dz*sl)*m,z+dz*m],w:wF(z)}))});loft('lace',R,()=>'trim',1)}}
const mm=.001;
window.FORM=(parts,S,joints)=>{const out=[],SK='#f0b0a4';let skinLine='#a05a4a';
 const S0=Object.assign({tone:'#f9e0d4',top:'#16607a',trim:'#f4f1e6',gold:'#f2b84a',pants:'#22303c',sock:'#f4f1e6',shoe:'#f2b84a',shoeD:'#cf8f2a',sole:'#fbfaf4',topShade:'#8fb0c0',pantsShade:'#232741',leg:1,arm:1,hem:.895,short:.672,sleeve:.222,fold:1},S);
 // 残す物：手、首、くつ。脚・うで・上着・ズボンは作り直す
 for(const q of parts){const sk=/^#f0b0a4$/i.test(q.shade),shoe=(()=>{let m=-9;for(const i of q.ix)m=Math.max(m,q.pos[i*3+1]);return m<.13})();if(sk&&q.line)skinLine=q.line;if(shoe&&!sk)continue;if(!sk)continue;const ix=[];for(let t=0;t<q.ix.length;t+=3){const T3=[q.ix[t],q.ix[t+1],q.ix[t+2]],c=[0,1,2].map(d=>T3.reduce((s,i)=>s+q.pos[i*3+d],0)/3),x=Math.min(...T3.map(i=>Math.abs(q.pos[i*3])));if(Math.max(...T3.map(i=>Math.abs(q.pos[i*3])))>.507&&c[1]<1.35||c[1]>1.352)ix.push(...T3)}if(ix.length){const pos=Float32Array.from(q.pos),nor=Float32Array.from(q.nor);for(const i of new Set(ix)){const ax=Math.abs(pos[i*3]),k=1-sm(.514,.556,ax);if(ax<.36||k<=0||pos[i*3+1]>1.35||pos[i*3+1]<1.15)continue;const y=pos[i*3+1]-1.275,z=pos[i*3+2]+.0255,L=Math.hypot(y,z)||1,[u,d,f,b]=tab(ARM,ax).map(v=>v*1.03*mm),c=y/L,s=z/L,R=1/Math.hypot(c/(c>0?u:d),s/(s>0?f:b)),t=1+(R*(ax<.500?.955:1.004)/L-1)*k;pos[i*3+1]=1.275+y*t;pos[i*3+2]=-.0255+z*t;const n=[nor[i*3]*(1-k),nor[i*3+1]*(1-k)+c*k,nor[i*3+2]*(1-k)+s*k],N=Math.hypot(...n)||1;n.forEach((v,d)=>nor[i*3+d]=v/N)}out.push({...q,pos,nor,ix,color:S0.tone,map:null})}}
 const LN={skin:skinLine,top:'#0c2f3f',pants:'#0d141c',trim:'#5a4a3a',gold:'#5e3c10',shoe:'#5a3a12',shoeD:'#4a3010',sole:'#4a4650'},SH={skin:SK,top:S0.topShade,pants:S0.pantsShade,trim:'#c9bccb',gold:'#bf9049',shoe:'#bf9049',shoeD:'#bf9049',sole:'#c9bccb'},CO={skin:S0.tone,top:S0.top,pants:S0.pants,trim:S0.trim,gold:S0.gold,shoe:S0.shoe,shoeD:S0.shoeD,sole:S0.sole};
 // 輪のならびから面を作る。rings[i][j]={p,w}、mat(i,j)＝色の名前。both＝左右
 const loft=(name,rings,mat,both,seam,shade)=>{for(const side of both?[1,-1]:[1]){const R=rings.length,M=rings[0].length,P=[],W=[],id=(i,j)=>i*M+(j%M);for(const r of rings)for(const v of r){P.push([v.p[0]*side,v.p[1],v.p[2]]);W.push(side>0?v.w:Object.fromEntries(Object.entries(v.w).map(([k,w])=>[+k>=6?+k+8:+k,w])))}
  let F=[],vol=0;for(let i=0;i<R-1;i++)for(let j=0;j<M;j++){const a=id(i,j),b=id(i,j+1),c=id(i+1,j+1),d=id(i+1,j),m=mat(i,j);if(seam&&[a,b,c,d].every(v=>Math.abs(P[v][0])<.0006))continue;F.push([a,b,c,m],[a,c,d,m])}
  const cr=(a,b,c)=>{const u=[0,1,2].map(d=>P[b][d]-P[a][d]),v=[0,1,2].map(d=>P[c][d]-P[a][d]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]};
  // 外向きにそろえる（最初の数段の、輪のまん中から見た向き）
  for(let i=0;i<Math.min(R-1,rings.good||R-1);i++){const c=[0,1,2].map(d=>rings[i].reduce((s,v)=>s+v.p[d]*(d?1:side),0)/M);for(let j=0;j<M;j++){const a=id(i,j),n=cr(a,id(i,j+1),id(i+1,j+1));vol+=n[0]*(P[a][0]-c[0])+n[1]*(P[a][1]-c[1])+n[2]*(P[a][2]-c[2])}}if(vol<0)F=F.map(f=>[f[0],f[2],f[1],f[3]]);
  const key=p=>p.map(v=>Math.round(v*2e4)).join(),N=new Map();for(const f of F){const n=cr(f[0],f[1],f[2]);for(const v of f.slice(0,3)){const k=key(P[v]),o=N.get(k)||[0,0,0];for(let d=0;d<3;d++)o[d]+=n[d];N.set(k,o)}}
  const nrm=v=>{const n=(N.get(key(P[v]))||[0,1,0]).slice();if(seam&&Math.abs(P[v][0])<.0006)n[0]=0;const L=Math.hypot(...n)||1;return n.map(x=>x/L)};
  for(const m of new Set(F.map(f=>f[3]))){const map=new Map(),ix=[];for(const f of F)if(f[3]===m)for(const v of f.slice(0,3)){if(!map.has(v))map.set(v,map.size);ix.push(map.get(v))}const vs=[...map.keys()],n=vs.length;out.push({raw:1,name,kind:'body',n,pos:Float32Array.from(vs.flatMap(v=>P[v])),nor:Float32Array.from(vs.flatMap(nrm)),uv:new Float32Array(n*2),wt:vs.map(v=>W[v]),sway:new Float32Array(n),ix,mo:null,map:null,color:CO[m],shade:shade||SH[m],line:LN[m],glow:0})}}};
 // 脚：上は短パンの中、下はくつの中まで
 {const ys=[...range(.07,.16,5),...range(.18,.70,24)],M=22;const R=ys.map(y=>{const [i,o,b,f]=tab(LEG,y),lo=sm(.575,.468,y),ft=sm(.135,.085,y),w={10:1-lo,11:lo*(1-ft),12:ft};return Array.from({length:M},(_,j)=>{const a=j/M*TAU;let [x,z]=oval(i,o,b,f,a,2.12);
   // ひざの皿と、その下の骨。すねの内は平ら、アキレスけんの両わきはくぼむ
   const fr=Math.max(0,Math.cos(a)),bk=Math.max(0,-Math.cos(a)),k=1+.045*Math.pow(fr,6)*Math.exp(-Math.pow((y-.512)/.020,2))+.03*Math.pow(fr,8)*Math.exp(-Math.pow((y-.458)/.014,2))-.05*Math.pow(Math.abs(Math.sin(2*a)),2)*bk*Math.exp(-Math.pow((y-.15)/.035,2));
   const mal=Math.pow(Math.abs(Math.sin(a)),6)*(Math.sin(a)<0?Math.exp(-Math.pow((y-.112)/.013,2)):Math.exp(-Math.pow((y-.100)/.013,2)))*3;
   {const A=a>Math.PI?a-TAU:a,H=LEGS.reduce((t,[A0,w,h,up,dn,mmh])=>{let d=Math.abs(A*180/Math.PI-A0);d=Math.min(d,360-d)/w;const e=(y-h)/(y>h?up:dn);const q=d*d+e*e;return t+mmh*Math.exp(-q*q)},0),L=Math.hypot(x,z)||1,g=1+H*(S0.def||0)*.4/L;x*=g;z*=g}
   return {p:[.077+(x*k+Math.sign(x)*mal)*mm*S0.leg,y,bone(y)+z*k*mm*S0.leg],w}})});loft('leg',R,()=>'skin',1)}
 // くつ下
 {const T=[[.07,2.8],[.09,2.8],[.112,2.8],[.13,2.8],[.142,3.2],[.146,2.6],[.146,.2]],R=T.map(([y,d])=>{const [i,o,b,f]=tab(LEG,y),ft=sm(.135,.085,y);return Array.from({length:20},(_,j)=>{const a=j/20*TAU,e=d+Math.pow(Math.abs(Math.sin(a)),6)*3*Math.exp(-Math.pow((y-.106)/.02,2)),[x,z]=oval(i+e,o+e,b+e,f+e,a,2.12);return {p:[.077+x*mm*S0.leg,y,bone(y)+z*mm*S0.leg],w:{11:1-ft,12:ft}}})});R.good=4;loft('sock',R,()=>'trim',1)}
 shoe(loft);
 // うで（Tの形。x が外、y が上）
 {const xs=[...range(.14,.30,6),...range(.312,.36,4),...range(.385,.517,7)],R=xs.map(x=>{const kA=S0.arm+(1.03-S0.arm)*sm(.40,.50,x),[u,d,f,b]=tab(ARM,x).map(v=>v*kA/S0.arm*(1-.12*sm(.503,.517,x))),lo=sm(.298,.358,x),h=sm(.515,.555,x);return Array.from({length:16},(_,j)=>{const a=j/16*TAU,c=Math.cos(a),s=Math.sin(a);return {p:[x,1.275+(c>0?u:d)*c*mm*S0.arm,-.0255+(s>0?f:b)*s*mm*S0.arm],w:{7:1-lo,8:lo*(1-h),9:h}}})});loft('arm',R,()=>'skin',1)}
 // 首と、えりの中
 {const M=24,A=j=>j/M*TAU,B=[98,62,78],w=(y,x)=>{const k=sm(1.285,1.345,y);return {3:1-k,4:k}},R=[];for(const t of [0,.25,.45,.62,.76,.87,.95,1])R.push(Array.from({length:M},(_,j)=>{const a=A(j),s=Math.sin(a),c=Math.cos(a),sd=s*s,[x0,z0]=oval(B[0],B[0],B[2],B[1],a,2.1),cx=.0365*s,cz=-.0275+.0365*c,cy=1.334*sd+(c>0?1.302:1.338)*(1-sd),e=1.28+.1*sd,r=Math.pow(1-Math.pow(t,e),1/e),y=1.225+(cy-1.225)*t;return {p:[cx+(x0*mm-cx)*r,y,cz+(z0*mm-cz)*r],w:w(y)}}));
  for(const [y,k] of [[1.345,.965],[1.357,.955],[1.37,.955],[1.383,.96]])R.push(R[7].map((v,j)=>{const a=A(j),q=sm(1.334,1.37,y),y1=v.p[1]+(y-1.334)*(1+(1.334-v.p[1])/(1.383-1.334)*(1));return {p:[.0365*k*Math.sin(a),Math.min(1.383,y1),-.0275-.002*q+.0365*k*Math.cos(a)],w:w(y1)}}));R.good=4;loft('neck',R,()=>'skin',0)}
 // 上着の胴。わきから上は、肩の丸みで、えりへつなぐ
 {const T=[[.888,143,107,113],[.93,133,100,103],[.98,120,93,91],[1.03,111,89,83],[1.08,108,89,80],[1.13,111,93,80],[1.17,115,94,80],[1.20,117,90,79]],M=44,h=S0.hem,ys=[...range(h,h+.014,1),...range(h+.04,1.137,9),1.1405,1.1575,1.161,1.18,1.20];
  const wt=(y,x)=>{const a=sm(.93,1.0,y),b=sm(1.0,1.10,y),c=sm(1.10,1.20,y),s=sm(.055,.125,Math.abs(x))*sm(1.21,1.27,y)*.8,w={0:1-a,1:a*(1-b),2:b*(1-c),3:c*(1-s)};if(s>0)w[x>0?6:14]=c*s;return w},ring=(y,g,dy=0)=>{const [w,f,b]=tab(T,y);return Array.from({length:M},(_,j)=>{const a=j/M*TAU,[x,z]=oval(w,w,b,f,a,2.35),lo=sm(1.08,.89,y)*S0.fold,fo=1+lo*.030*Math.cos(a*7+1.1+y*9)+lo*.016*Math.sin(a*12-y*14);return {p:[x*fo*mm*g,y+dy,(z*fo*g)*mm],w:wt(y,x*mm)}})};
  const R=ys.map(y=>ring(y,1)),base=R.length-1;const COL=[.0725,1.310,.047,1.277,-.078,1.322];// えり：横の幅と高さ、前、後ろ
  for(const t of [.16,.32,.48,.62,.75,.86,.94,1]){R.push(R[base].map((v,j)=>{const a=j/M*TAU,s=Math.sin(a),c=Math.cos(a),sd=s*s,cx=COL[0]*s,cz=c>0?COL[2]*c-.012*(1-c):COL[4]*-c-.012*(1+c),cy=COL[1]*sd+(c>0?COL[3]:COL[5])*(1-sd),e=1.55+1.35*sd,r=Math.pow(1-Math.pow(t,e),1/e),y=v.p[1]+(cy-v.p[1])*t,p=[cx+(v.p[0]-cx)*r,y,cz+(v.p[2]-cz)*r];return {p,w:wt(p[1],p[0])}}))}
  const last=R[R.length-1],lip=(k,dy)=>R.push(last.map(v=>({p:[v.p[0]*k,v.p[1]+dy,-.014+(v.p[2]+.014)*k],w:v.w})));lip(.955,.0055);lip(.90,.002);lip(.89,-.012);
  const n=R.length,s0=ys.indexOf(1.1405),L=(i,j)=>i>=n-4?'trim':i===0?'trim':i===s0?(j%2?(j%6===1?'gold':'trim'):'top'):'top';R.good=undefined;loft('shirt',R,L,0,0,SH.top)}
 // そで：肩の丸い所から、二のうでのまん中まで
 {const M=20,e=S0.sleeve,A=[[-.047,.12],[-.040,.52],[-.027,.80],[-.012,.965],[.004,1],[.03,1.0],[.06,1.0],[.09,1.01],[e-.109-.012,1.03],[e-.109,1.035],[e-.109,.97],[e-.139,.95]],R=A.map(([d,k],i)=>Array.from({length:M},(_,j)=>{const a=j/M*TAU,c=Math.cos(a),s=Math.sin(a),q=sm(.0,.12,d),fo=1+q*.035*Math.cos(a*5+.7);return {p:[.109+d,1.271+(c>0?43:46+3*q)*c*k*fo*mm,-.025+(s>0?47:46)*s*k*fo*mm],w:{7:1-.25*sm(.0,-.04,d),6:.25*sm(.0,-.04,d)}}}));R.good=9;loft('sleeve',R,i=>i===8||i===9?'trim':'top',1,0,SH.top)}
 // 短パン：腰は左右で1つの輪、またの下から2本に分かれる
 {const Mo=18,Mi=8,M=Mo+Mi,P=[[.76,146,100,106],[.80,148,102,111],[.84,147,102,112],[.88,139,100,106],[.93,128,95,96],[.98,116,88,85]],T=[[.655,67,80,84,82],[.70,68,79,87,84],[.75,69.5,77,92,88],[.80,71,75,99,93],[.85,73,72,103,95]],h=S0.short,ys=[h,h+.011,.70,.715,.74,.762,.782,.80,.82,.845,.87,.90,.93,.96];
  const R=[[h+.03,.95],[h+.0008,.955],...ys.map(y=>[y,1])].map(([y,g])=>{const k=sm(.768,.838,y),[w,f,b]=tab(P,y),[i,o,bk,fr]=tab(T,y),up=sm(.94,.80,y);return Array.from({length:M},(_,j)=>{let D,a;const c0=42/180*Math.PI;if(j<=Mo){const u=j/Mo,f0=u*Math.PI;D=oval(w,w,b,f,f0,2.3);if(!j||j===Mo)D[0]=0;a=-c0+u*(Math.PI+2*c0)}else{const u=(j-Mo)/Mi;D=[0,-b+(f+b)*u];a=Math.PI+c0+u*(Math.PI-2*c0)}const E=oval(i,o,bk,fr,a,2.15),fo=1+.022*sm(.80,.66,y)*Math.cos(a*5+.4);E[0]=E[0]*fo*g+80;E[1]=E[1]*fo*g-2;return {p:[(E[0]+(D[0]-E[0])*k)*mm,y,(E[1]+(D[1]-E[1])*k)*mm],w:{0:1-up,10:up}}})});R.good=undefined;loft('shorts',R,i=>i<=2&&i>=1?'gold':'pants',1,1,SH.pants)}
 return out};
})();
