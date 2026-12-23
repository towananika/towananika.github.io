/* えんがわ：景色（絵＋近さの地図を WebGL でずらす）、床の映りこみ、障子、歌と歌詞 */
(()=>{'use strict';
const $=i=>document.getElementById(i), B=document.body;
// t：歌詞の1句ごとの始まり（秒）。end：その番の終わり。fx：たて画面で見せる中心、glow：障子にすける光、sky：ふるもの
const S={
 haru:{ji:'春',name:'朧月夜',fx:.63,glow:'#e0c38a',air:'petal',sway:1.6,
  t:[[9.8,19.8,29.8,39.8],[54.8,64.8,74.8,84.8]],end:[50.6,95.7],
  w:[['菜の花畑に 入日薄れ','見わたす山の端 霞ふかし','春風そよふく 空を見れば','夕月かかりて におい淡し'],['里わの火影も 森の色も','田中の小路を たどる人も','蛙のなくねも かねの音も','さながら霞める 朧月夜']]},
 natsu:{ji:'夏',name:'浜辺の歌',fx:.42,glow:'#c3d2f2',air:'',sway:1.3,
  t:[[12.5,24.9,37.3,49.7],[68.4,80.8,93.2,105.6]],end:[62.7,118.7],
  w:[['あした浜辺を さまよえば','昔のことぞ しのばるる','風の音よ 雲のさまよ','よする波も かいの色も'],['ゆうべ浜辺を もとおれば','昔の人ぞ しのばるる','よする波よ かえす波よ','月の色も 星のかげも']]},
 aki:{ji:'秋',name:'紅葉',fx:.5,glow:'#f0a45c',air:'leaf',sway:1.1,
  t:[[12,23.5,34.9,46.3],[63.5,74.9,86.3,97.7]],end:[57.7,109.3],
  w:[['秋の夕日に 照る山紅葉','濃いも薄いも 数ある中に','松をいろどる 楓や蔦は','山のふもとの 裾模様'],['渓の流れに 散り浮く紅葉','波にゆられて 離れて寄って','赤や黄色の 色さまざまに','水の上にも 織る錦']]},
 fuyu:{ji:'冬',name:'故郷',fx:.6,glow:'#93a3d0',air:'snow',sway:0,
  t:[[10.1,19.6,29,38.5],[52.7,62.2,71.7,81.1],[95.3,104.8,114.3,123.8]],end:[48,90.6,133.4],
  w:[['兎追いし かの山','小鮒釣りし かの川','夢は今も めぐりて','忘れがたき 故郷'],['如何にいます 父母','恙なしや 友がき','雨に風に つけても','思いいずる 故郷'],['こころざしを はたして','いつの日にか 帰らん','山はあおき 故郷','水は清き 故郷']]}};
const ORDER=['haru','natsu','aki','fuyu'], V='?v=1';
const slow=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return localStorage.getItem('engawa-'+k)}catch(e){return null}},set(k,v){try{localStorage.setItem('engawa-'+k,v)}catch(e){}}};
const m=new Date().getMonth(); let cur=ORDER[m<2||m>10?3:Math.floor((m-2)/3)];

/* ── 絵を読む ── */
const cache={};
const img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(new Error(u));i.src=u});
const load=k=>cache[k]||(cache[k]=Promise.all([img(`img/${k}.webp${V}`),img(`img/${k}-d.webp${V}`)]).catch(e=>{delete cache[k];throw e}));

/* ── WebGL ── */
const FS=`#version 300 es
precision highp float; out vec4 o; in vec2 q;
uniform sampler2D A,D; uniform vec2 R,E,C,P; uniform float I,F,T,W,Z; uniform vec3 G;
// E 見る向き(-1..1)、C 絵の中心、P 見える幅と高さ、I ずれの大きさ、F 床の高さ、T 時間、W 風、Z 上のかまち
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 at(vec2 u){return vec2(C.x+(u.x-.5)*P.x,C.y+(u.y-.5)*P.y);}   // 画面(下が0) → 絵(上が0)は最後に
vec3 look(vec2 u){
  vec2 p=at(vec2(u.x,1.-u.y)), k=E*I*vec2(1.,-.6); float pd=1.,d=0.; vec2 s=p; float l=1.,pl=1.;
  for(int i=0;i<=28;i++){ l=1.-float(i)/28.; s=p+k*(l-.22); d=texture(D,s).r; if(d>=l)break; pl=l; pd=d; }
  float a=pl,b=l; for(int i=0;i<4;i++){ float c=(a+b)*.5; if(texture(D,p+k*(c-.22)).r>=c)b=c; else a=c; } s=p+k*(b-.22);
  vec3 m=texture(D,s).rgb;
  vec2 w=vec2(n(vec2(s.x*90.,s.y*260.-T*1.1))-.5,n(vec2(s.x*70.+T*.5,s.y*300.+T*.9))-.5)*m.g*vec2(.0045,.006)*(.35+m.r);
  float g=sin(T*.9+s.x*9.)*.6+sin(T*1.7+s.x*23.+s.y*11.)*.3+n(vec2(s.x*40.+T*.8,s.y*40.))*.5-.25;
  w+=vec2(g,g*.25)*m.b*W*.0016*(.3+m.r);
  vec3 c=texture(A,s+w).rgb; c+=m.g*.10*pow(n(vec2(s.x*150.+T*.3,s.y*520.-T*1.3)),6.)*vec3(1.,.95,.85);
  return c;
}
vec3 wood(vec2 p){float g=n(vec2(p.x*3.,p.y*60.))*.5+n(vec2(p.x*9.,p.y*190.))*.35+n(vec2(p.x*1.2,p.y*14.))*.4;return mix(vec3(.105,.062,.040),vec3(.255,.158,.100),g*.8);}
void main(){
  vec2 u=q; float asp=R.x/R.y, f=F+E.y*.010; vec3 c;
  if(u.y>f){
    c=look(vec2(u.x,(u.y-f)/(1.-f)));
    float t=1.-u.y; c*=mix(.70,1.,smoothstep(Z,Z+.09,t));                       // 軒の下のかげ
    if(t<Z){ vec2 p=vec2(u.x*asp+E.x*.03,t*2.2); c=wood(p*vec2(1.,.6))*.42; c+=G*.10*smoothstep(Z*.45,Z,t); c*=smoothstep(Z,Z-.003,t)*.9+.1; }
    c*=mix(.72,1.,smoothstep(0.,.012,u.y-f));
  }else{
    float t=(f-u.y)/f;                                  // 0 外がわ → 1 手前
    float z=1./(.42+t), x=(u.x-.5)*asp*z*.9+E.x*.10*t*z;
    float v=z*3.9, id=floor(v), e=fract(v), pw=.42*z*z*3.9/(f*R.y);     // pw：1ドットが板の何枚ぶんか
    float br=h(vec2(id,1.)), off=h(vec2(id,3.))*9.;
    vec3 w=wood(vec2(x*.7+off,id*.37+e*.13))*(.95+.55*br);
    float gw=max(.020,pw*1.3), gap=smoothstep(0.,gw,e)*smoothstep(0.,gw,1.-e);
    float j=abs(fract(x*.21+h(vec2(id,7.)))-.5); gap*=smoothstep(.0,.0022,j)*.6+.4;
    float lit=smoothstep(gw*3.5,gw,e)*smoothstep(0.,gw,e);           // 板の角の細い光
    vec2 s=at(vec2(u.x+(br-.5)*.012,1.-clamp(.06+t*.94,0.,1.)))+E*I*vec2(.25,-.1);
    float lod=mix(3.2,5.2,t);
    vec3 m=(textureLod(A,s,lod).rgb*2.+textureLod(A,s+vec2(.004,.03),lod+.5).rgb+textureLod(A,s-vec2(.004,.03),lod+.5).rgb)*.25;
    float fr=mix(.58,.20,smoothstep(0.,.9,t))*(.80+.4*br);
    c=w*(.30+1.15*mix(m,vec3(dot(m,vec3(.33))),.4))+m*fr*(.80+.35*n(vec2(x*2.4+off,v*7.)));
    c=c*mix(.22,1.,gap)+m*lit*.10; c*=mix(1.,.58,t*t); c+=G*.22*smoothstep(.030,.0,t);
  }
  vec2 g=u-.5; c*=1.-dot(g,g)*.30; c+=(h(u*R+fract(T))-.5)/200.; o=vec4(c,1.);
}`;
const gc=$('gl'), gl=gc.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'}); let U=null, tex=null, scale=1;
function init(){
  if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  try{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,`#version 300 es
  out vec2 q;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);q=p;gl_Position=vec4(p*2.-1.,0,1);}`));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));gl.useProgram(p);
  U={};for(const k of'ADRECPIFTWZG')U[k]=gl.getUniformLocation(p,k);gl.uniform1i(U.A,0);gl.uniform1i(U.D,1);gl.bindVertexArray(gl.createVertexArray());return true}catch(e){console.warn(e);return false}
}
function upload(i,im,mip){
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,gl.RGB,gl.UNSIGNED_BYTE,im);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t;
}
let GLOK=init(), asp=16/9;
if(!GLOK)B.classList.add('nogl');
gc.addEventListener('webglcontextlost',e=>{e.preventDefault();GLOK=false;B.classList.add('nogl')});
gc.addEventListener('webglcontextrestored',()=>{GLOK=init();if(GLOK){B.classList.remove('nogl');tex=null;show(cur)}});

const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
async function show(k){
  const [a,d]=await load(k); asp=a.naturalWidth/a.naturalHeight; $('still').src=a.src;
  if(GLOK){const old=tex;tex=[upload(0,a,true),upload(1,d,false)];if(old)old.forEach(t=>gl.deleteTexture(t));gl.uniform3fv(U.G,rgb(S[k].glow))}
  seed(k); size();
}

/* ── 大きさ ── */
let W=0,H=0,F=.21; const fc=$('fx'),fx=fc.getContext('2d');
function size(){
  W=innerWidth;H=innerHeight; F=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--floor'))/100||.21;
  const r=Math.min(devicePixelRatio||1,W*H>2.2e6?1:1.6)*scale;
  gc.width=Math.round(W*r);gc.height=Math.round(H*r); const p=Math.min(devicePixelRatio||1,2);fc.width=W*p;fc.height=H*p;fx.setTransform(p,0,0,p,0,0);
}
addEventListener('resize',size);

/* ── 視点：マウス、指、かたむき、なにもしない時は息のようにゆっくり ── */
let tx=0,ty=0,x=0,y=0,pan=0,panT=0,last=-1e9,drag=null,tilt=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const st=$('stage');
st.addEventListener('pointermove',e=>{
  wake(e);
  if(e.pointerType==='mouse'){tx=e.clientX/W*2-1;ty=e.clientY/H*2-1;last=performance.now()}
  else if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;panT=clamp(drag.p-dx/W*1.1,-1,1);tx=clamp(-dx/W*2.4,-1,1);ty=clamp(-dy/H*2,-1,1);last=performance.now()}
});
st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('button'))drag={x:e.clientX,y:e.clientY,p:panT};wake(e)});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{drag=null});
document.documentElement.addEventListener('mouseleave',()=>{last=-1e9});
addEventListener('deviceorientation',e=>{
  if(e.gamma==null||drag)return; const land=W>H, a=land?e.beta:e.gamma, b=land?e.gamma:e.beta;
  if(!tilt)tilt={a,b}; tilt.a+=(a-tilt.a)*.004;tilt.b+=(b-tilt.b)*.004;           // 持ちかたが変わったら、そこを真ん中にする
  if(Math.abs(a-tilt.a)+Math.abs(b-tilt.b)>1.2){tx=clamp((a-tilt.a)/16,-1,1);ty=clamp((b-tilt.b)/16,-1,1);last=performance.now()}
});

/* ── 雪・花びら・葉 ── */
let bits=[];
function seed(k){
  const a=S[k].air,n=slow?0:a==='snow'?Math.min(190,W*H/5200|0):a==='leaf'?15:a==='petal'?16:0; bits=[];
  for(let i=0;i<n;i++){const z=Math.pow(Math.random(),a==='snow'?1.8:1);bits.push({a,z,x:Math.random(),y:Math.random(),r:Math.random()*7,s:Math.random()*2-1,c:Math.random()})}
}
const LEAF=['#c8321d','#dd5a1f','#e89a2b','#a5261a'];
function drops(dt,t){
  fx.clearRect(0,0,W,H); if(!bits.length)return; const h=H*(1-F)-H*.01*y; fx.save();fx.beginPath();fx.rect(0,H*.045,W,h-H*.045);fx.clip();
  for(const b of bits){
    const w=Math.sin(t*.5+b.r)*.5+Math.sin(t*.23)*.5;
    if(b.a==='snow'){b.y+=dt*(.022+.055*b.z);b.x+=dt*(.008*w+.004)*(.4+b.z)}else{b.y+=dt*(.035+.035*b.z);b.x+=dt*(.02+.028*w)*(.5+b.z);b.r+=dt*b.s*1.2}
    if(b.y>1.04){b.y=-.05;b.x=Math.random()}if(b.x>1.06)b.x=-.05;if(b.x<-.06)b.x=1.05;
    const X=b.x*W-x*W*.028*b.z,Y=b.y*h-y*H*.014*b.z;
    if(b.a==='snow'){const r=.7+b.z*2.5;fx.globalAlpha=.35+.45*(1-b.z*.55);fx.fillStyle='#fff';fx.beginPath();fx.arc(X,Y,r,0,7);fx.fill()}
    else{const r=b.a==='leaf'?5+b.z*8:1.8+b.z*2.6;fx.save();fx.translate(X,Y);fx.rotate(b.r);fx.scale(1,.35+.65*Math.abs(Math.sin(t*1.1*b.s+b.r)));fx.globalAlpha=b.a==='leaf'?.92:.75;
      if(b.a==='leaf'){fx.fillStyle=LEAF[b.c*4|0];fx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5*.93,q=i%2?r*.36:r*(i===0?1.1:i===4||i===6?.72:.98);fx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}fx.closePath();fx.fill();fx.strokeStyle=fx.fillStyle;fx.lineWidth=1;fx.beginPath();fx.moveTo(0,0);fx.lineTo(0,r*1.15);fx.stroke()}
      else{fx.fillStyle='#fbe58a';fx.beginPath();fx.ellipse(0,0,r,r*.62,0,0,7);fx.fill()}
      fx.restore()}
  }
  fx.restore();
}

/* ── 毎こま ── */
let pt=0,slowN=0,count=0;
function frame(now){
  requestAnimationFrame(frame); if(document.hidden||!W)return;
  const moving=Math.abs(tx-x)+Math.abs(ty-y)>.004&&now-last<4000; if(now-pt<(moving?14:30))return;
  const dt=Math.min(.1,(now-pt)/1000);pt=now; const t=now/1000;
  if(now-last>3500&&!slow){tx=Math.sin(t*.21)*.55;ty=Math.sin(t*.16+1)*.35}else if(now-last>3500){tx=ty=0}
  const k=1-Math.exp(-dt*(now-last>3500?.9:4.2)); x+=(tx-x)*k;y+=(ty-y)*k;pan+=(panT-pan)*(1-Math.exp(-dt*5));
  draw(t); if(B.classList.contains('open'))drops(dt,t);
  st.style.setProperty('--sx',(-x*W*.018).toFixed(1)+'px');
  // 重い端末では、こまかさを下げる
  if(++count>40&&count<400){if(dt>.075)slowN++;if(slowN>25&&scale>.5){scale*=.75;slowN=0;size()}}
}
function draw(t){
  if(!GLOK||!tex)return; const h=H*(1-F),sa=W/h,z=.93; let pw,ph; if(sa<asp){ph=z;pw=z*sa/asp}else{pw=z;ph=z*asp/sa}
  const room=Math.max(0,(z-pw)/2), c=clamp(S[cur].fx,.5-room,.5+room);
  gl.viewport(0,0,gc.width,gc.height);
  gl.uniform2f(U.R,W,H);gl.uniform2f(U.E,x,y);gl.uniform2f(U.C,clamp(c+pan*room,.5-room,.5+room),.5+(z-ph)*0.);gl.uniform2f(U.P,pw,ph);
  gl.uniform1f(U.I,.040*Math.min(1,pw/z+.25));gl.uniform1f(U.F,F);gl.uniform1f(U.T,slow?0:t%1000);gl.uniform1f(U.W,S[cur].sway);gl.uniform1f(U.Z,.045);
  gl.drawArrays(gl.TRIANGLES,0,3);
}

/* ── 歌 ── */
const au=new Audio(); au.preload='none'; let want=true, fade=0;
const ICON={play:'M7 4l13 8-13 8z',stop:'M6 4h4v16H6zM14 4h4v16h-4z'};
function face(){const on=!au.paused;$('play').setAttribute('aria-label',on?'歌をとめる':'歌をながす');$('play').querySelector('path').setAttribute('d',on?ICON.stop:ICON.play)}
for(const e of['play','pause','ended'])au.addEventListener(e,face);
function ramp(to,ms){clearInterval(fade);const a=au.volume,s=performance.now();return new Promise(ok=>{fade=setInterval(()=>{const p=Math.min(1,(performance.now()-s)/ms);au.volume=a+(to-a)*p;if(p>=1){clearInterval(fade);ok()}},40)})}
async function sing(){
  try{await au.play();$('msg').textContent=''}catch(e){if(e.name!=='AbortError'){$('msg').textContent=e.name==='NotAllowedError'?'左下のボタンを押すと、歌がながれます。':'歌を読みこめませんでした。通信をたしかめて、もう一度押してください。'}}
  face();
}
let line='';
au.addEventListener('timeupdate',()=>{
  const s=S[cur],t=au.currentTime;let w='';
  if(wordsOn&&!turning)s.t.forEach((v,i)=>{if(t>=v[0]-.3&&t<s.end[i]+.6){let j=0;while(j<3&&t>=v[j+1]-.25)j++;w=s.w[i][j]}});
  if(w===line)return;line=w;const u=$('uta');u.classList.remove('on');
  setTimeout(()=>{if(line!==w||!w)return;u.replaceChildren(...w.split(' ').map(p=>{const e=document.createElement('span');e.textContent=p;return e}));u.classList.add('on')},w?650:0);
});
au.addEventListener('ended',()=>{line='';$('uta').classList.remove('on');setTimeout(()=>{if(!want||turning||!au.ended)return;stay?(au.currentTime=0,sing()):go(ORDER[(ORDER.indexOf(cur)+1)%4])},2500)});

/* ── 障子と季節 ── */
const wait=ms=>new Promise(r=>setTimeout(r,ms)); let turning=false;
const ink=(id,a)=>$(id).replaceChildren(...a.map(([t,n,c])=>{const e=document.createElement('span');e.textContent=t;e.className=c;e.style.setProperty('--n',n);return e}));
function label(k,first){
  document.documentElement.style.setProperty('--glow',S[k].glow); ink('t1',first?[...'えんがわ'].map((c,i)=>[c,i+1,'big']):[[S[k].ji,2,'big']]); ink('t2',first?[[S[k].ji,3,'small'],[S[k].name,4,'small']]:[[S[k].name,2,'small']]);
  $('name').textContent=S[k].name; for(const b of $('seasons').children)b.setAttribute('aria-pressed',b.dataset.k===k);
}
async function open_(){
  turning=true;$('enter').disabled=true;$('enter').textContent='あけています';
  au.src=`audio/${cur}.mp3${V}`; au.volume=1; sing(); if(!ready)ready=show(cur);   // 押したその時に鳴らし始める（ブラウザの決まり）
  try{await ready}catch(e){au.pause();$('msg').textContent='';$('enter').disabled=false;$('enter').textContent='もう一度あける';ready=null;turning=false;return}
  B.classList.add('open');wake();await wait(2000);B.classList.add('still-move');turning=false;load(ORDER[(ORDER.indexOf(cur)+1)%4]).catch(()=>{});
}
async function go(k){
  if(turning||k===cur&&!au.ended)return; turning=true;line='';$('uta').classList.remove('on');
  const next=load(k); next.catch(()=>{}); if(!au.paused)ramp(0,1300);
  B.classList.remove('still-move');B.classList.add('turning');void st.offsetWidth;label(k);B.classList.remove('open');await wait(slow?300:2100);
  au.pause();
  try{await next}catch(e){$('msg').textContent='景色を読みこめませんでした。通信をたしかめてください。';label(cur);B.classList.add('open');B.classList.remove('turning');turning=false;clearInterval(fade);au.volume=1;return}
  cur=k;panT=pan=0;await show(k);clearInterval(fade);au.src=`audio/${k}.mp3${V}`;au.volume=1;if(want)sing();else face();
  await wait(slow?300:900);B.classList.add('open');wake();await wait(2000);B.classList.add('still-move');B.classList.remove('turning');turning=false;load(ORDER[(ORDER.indexOf(k)+1)%4]).catch(()=>{});
}

/* ── 操作 ── */
let idle=0,wordsOn=store.get('words')!=='0',stay=store.get('stay')==='1';
function wake(e){
  // 景色を見ている間は操作を出さない。床の近くか、さわった時だけ出す
  if(e&&e.type==='pointermove'&&(e.pointerType!=='mouse'||(e.clientY<H*(1-F-.08)&&B.classList.contains('idle'))))return;
  B.classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>{if(!$('bar').contains(document.activeElement)||!document.activeElement.matches(':focus-visible'))B.classList.add('idle')},4500);
}
for(const k of ORDER){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=S[k].ji;b.setAttribute('aria-label',`${S[k].ji}、${S[k].name}`);b.onclick=()=>go(k);$('seasons').append(b)}
$('enter').onclick=open_;
$('play').onclick=()=>{if(au.paused){want=true;au.volume=1;sing()}else{want=false;au.pause()}};
const words=()=>{$('words').textContent=wordsOn?'歌詞をかくす':'歌詞を出す';$('words').setAttribute('aria-pressed',wordsOn);if(!wordsOn){line='';$('uta').classList.remove('on')}};
$('words').onclick=()=>{wordsOn=!wordsOn;store.set('words',wordsOn?1:0);words()};
const loop=()=>{$('loop').textContent=stay?'この季節をくり返す':'次の季節へ進む';$('loop').setAttribute('aria-label','歌がおわったら：'+$('loop').textContent)};
$('loop').onclick=()=>{stay=!stay;store.set('stay',stay?1:0);loop()};
if(!document.documentElement.requestFullscreen)$('full').hidden=true;
$('full').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})};
document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'もとの大きさ':'全画面'});
$('about').onclick=()=>$('info').showModal();$('close').onclick=()=>$('info').close();
$('info').addEventListener('click',e=>{if(e.target===$('info'))$('info').close()});
addEventListener('keydown',e=>{
  if($('info').open)return;wake();if(!B.classList.contains('open')||e.target.closest('button')&&e.key===' ')return;
  if(e.key===' '){e.preventDefault();$('play').click()}
  if(e.key==='ArrowRight')go(ORDER[(ORDER.indexOf(cur)+1)%4]);if(e.key==='ArrowLeft')go(ORDER[(ORDER.indexOf(cur)+3)%4]);
});
label(cur,true);words();loop();size();
let ready=show(cur);ready.catch(()=>{});
requestAnimationFrame(frame);
})();
