'use strict';
const $=s=>document.querySelector(s);
const {orders,calc,rules,open:unlocked,fresh,restore,route}=Astra;
const key='astra:market:1';
const params=new URLSearchParams(location.search);
const practice=params.get('v')==='1'&&/^0[1-6]$/.test(params.get('order')||'');
const home=location.protocol==='file:'?'./'+encodeURIComponent(decodeURIComponent(location.pathname.split('/').pop())):'./';
const num=n=>String(n).padStart(2,'0');
const btn=(act,label,cls='')=>'<button class="btn '+cls+'" data-act="'+act+'">'+label+'</button>';
const dialog=$('#popup');
let canSave=true,picked=null,state=fresh(),copyText='',showing='';
if(practice)state=fresh(Number(params.get('order')));
else try{
  const raw=localStorage.getItem(key);
  if(raw!==null)state=restore(JSON.parse(raw));
  if(!state){state=fresh();canSave=false;}
}catch{canSave=false;}
function save(){
  if(canSave&&!practice)try{localStorage.setItem(key,JSON.stringify(state));}catch{canSave=false;}
}
function popup(title,html,kind=''){
  showing=kind;
  $('#heading').textContent=title;
  $('#content').innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function closePopup(){dialog.close();showing='';}
function goal(cls,label,value,ok){
  return '<div class="goal"><i class="food '+cls+'"></i><div><small>'+label+'</small>'+(ok?'<b>✓ '+value+'</b>':value)+'</div></div>';
}
function render(){
  const {id,side,loads,done}=state,g=orders[id],d=loads.length,t=calc(id,side,loads);
  const over=d===3||t.issues.length>0;
  const r=rules(id,side),day=Math.min(3,d+(over?0:1));
  const today=r.day===day;
  const harvest=r.farm+(today&&r.assist==='畑'?2:0);
  const available=t.stock+(side&&!over?harvest:0);
  const cap=r.oven+(today&&r.assist==='窯'?2:0);
  $('#chapter').textContent=(practice?'練習 ':'')+num(id);
  $('#name').textContent=g.name;
  $('#day').innerHTML=day+'日目 <small>／ 3日</small>';
  $('#targets').innerHTML=goal('loaf','初日のパン',d?t.early+' / '+g.early+'個':g.early+'個以上',t.early>=g.early)+
    goal('grain','残す種',g.seed+'袋以上',over&&t.stock>=g.seed)+
    goal('loaf',id===6?'合計 ぴったり':'パン合計',t.bread+' / '+g.total+'個',id===6?t.bread===6:t.bread>=g.total)+
    goal('sack',id===6?'未加工を0に':'未加工',t.queue+'袋',id===6&&over&&t.queue===0);
  for(const tile of document.querySelectorAll('.tile')){
    const chosen=side===tile.dataset.act;
    tile.classList.toggle('built',chosen);
    tile.classList.toggle('empty',!chosen);
    tile.disabled=!!d;
    tile.setAttribute('aria-pressed',String(chosen));
    tile.querySelector('.sign').textContent=chosen?'共同倉庫':d?'空き地':'倉庫候補';
  }
  const last=t.history.at(-1);
  const current=last?'出荷履歴　'+loads.join(' → ')+'袋':'';
  const bonus='応援は'+r.day+'日目。'+(r.assist==='窯'?'窯であと2個焼けるよ。':'畑であと2袋収穫するよ。');
  let msg,controls,feedback;
  $('#stock').textContent=side?'畑 '+available+'袋'+(over?'':' (＋'+harvest+')'):'毎朝 3袋';
  $('#capacity').textContent=side?'窯 '+(over?r.oven:cap)+'個 / 日':'毎日 2個';
  $('#limit').textContent=over?(t.win?'配達完了':'要確認'):'1日 3袋まで';
  $('.lights').innerHTML=orders.slice(1).map(g=>'<i class="'+(done.includes(g.id)?'on':'')+'">✦</i>').join('');
  $('.lights').hidden=!done.length;
  $('#land').dataset.complete=done.join('');
  if(over){
    msg=t.win?'ありがとう！':t.issues.join('。')+'。戻って試してみよう。';
    if(!practice&&t.win&&done.includes(id))msg='ふたりで焼いたパンは'+t.bread+'個。'+g.gift+'が街を彩っているよ。';
    if(practice&&t.win)msg='成功！ ふたりで注文を達成したね。';
    controls='<div class="bar">'+btn('result','結果を見る','primary')+btn(t.win?'book':'undo',t.win?'注文帳へ':'一手戻す')+'</div>';
    feedback='出荷　'+loads.join(' → ')+'袋　／　畑の残り '+t.stock+'袋';
  }else if(!side){
    msg=g.intro+' 共同倉庫をどちらに置く？';
    controls='<div class="bar pick">'+btn('L','農場のとなり <small>収穫 ＋1袋</small>')+btn('R','パン屋のとなり <small>加工 ＋1個</small>','primary')+'</div>';
    feedback='畑の小麦は最初に1袋。毎朝収穫して、1袋からパンを1個焼くよ。';
  }else{
    msg=day===1?bonus+' 今日は何袋送る？':
      (last.made+'個焼けたよ。')+(t.queue?'窯の前に小麦が'+t.queue+'袋あるよ。':'')+
      (today?'今日は'+r.assist+'を応援するよ！':bonus);
    if(id===6&&day===3)msg='予約の残りは'+(6-t.bread)+'個。窯の前の'+t.queue+'袋も使い切ろう。';
    const undo='<button class="undo" data-act="undo" title="一手戻す" aria-label="一手戻す"><svg><use href="#i-undo"/></svg></button>';
    controls='<div class="bar">'+undo+[0,1,2,3].map(n=>'<button class="num" data-act="n'+n+'" aria-label="'+n+'袋" aria-pressed="'+(picked===n)+'">'+n+'</button>').join('')+
      '<button class="btn primary send" data-act="send" '+(picked===null?'disabled':'')+'>'+(picked===null?'出荷量を選ぶ':picked?picked+'袋送る':'今日は送らない')+'</button></div>';
    feedback='出荷量を選ぶと、今日の結果を予想できます。'+(current?'　'+current:'');
    if(picked!==null){
      const preview=calc(id,side,[...loads,picked]);
      feedback='予想　畑に'+preview.stock+'袋　・　累計パン'+preview.bread+'個　・　未加工'+preview.queue+'袋';
      if(preview.issues.length)feedback+='　⚠ '+preview.issues.join('、');
    }
  }
  $('#message').textContent=msg;
  $('#choices').innerHTML=controls;
  $('#feedback').textContent=feedback;
  $('#feedback').className=feedback.includes('⚠')?'warn':'';
  $('#save').textContent=practice?'練習中 ・ 本編には保存されません':canSave?'達成 '+done.length+' / 6　 ·　この端末に自動保存':'保存できないため、この画面でのみ遊べます';
  $('[data-act="reset"]').hidden=!side;
  $('[data-act="hint"]').hidden=over;
  $('#land').classList.toggle('festival',done.includes(6));
}
function update(){
  picked=null;
  closePopup();
  save();
  render();
}
function ship(n){
  const parcel=$('#parcel');
  parcel.classList.remove('fly');
  parcel.replaceChildren();
  if(!n)return;
  parcel.innerHTML='<span class="wagon"><i class="food sack"></i><b>'+n+'</b></span>';
  void parcel.offsetWidth;parcel.classList.add('fly');
  const oven=$('.oven');oven.classList.remove('baking');void oven.offsetWidth;oven.classList.add('baking');
}
function dispatch(){
  if(picked===null||!state.side||state.loads.length>=3)return;
  const n=picked;
  state.loads.push(n);
  const t=calc(state.id,state.side,state.loads);
  if(t.win&&!practice&&!state.done.includes(state.id))state.done.push(state.id);
  update();
  ship(n);
  Sound.fx(t.win?'win':'send');
  if(t.issues.length||state.loads.length===3)result();
  else $('.num')?.focus({preventScroll:true});
}
function result(){
  const {id,loads,side,done}=state,t=calc(id,side,loads),g=orders[id];
  let html='<div class="stats"><span>パン '+t.bread+'個</span><span>種 '+t.stock+'袋</span><span>未加工 '+t.queue+'袋</span></div>';
  if(t.win){
    html+='<p>農家に'+Math.ceil(t.bread/2)+'個、パン屋に'+Math.floor(t.bread/2)+'個。共同の注文を達成しました。</p>';
    if(!practice)html+='<p class="reward">✦　'+g.gift+'を獲得　 ·　'+done.length+' / 6</p>';
    const next=practice?'<a class="btn primary" href="'+home+'" >本編へ</a>':
      (id===2||id===3)&&!done.includes(4)&&!done.includes(5)?btn('talk','ノヴァと相談する','primary'):
      (id===4||id===5)&&!done.includes(6)?btn('m6','収穫祭へ','primary'):btn('book','注文帳へ','primary');
    html+=next+'<div class="bar">'+btn('share','注文を共有')+btn('restart','もう一度')+'</div>';
  }else{
    html+='<p class="warn">'+t.issues.join('。')+'。</p><p>'+hintText()+'</p>'+btn('undo','一手戻す','primary')+btn('restart','倉庫の配置からやり直す');
  }
  popup(t.win?(!practice&&done.length===6?'市場が完成しました！':g.name+'　達成！'):'もう一度考えよう',html,'result');
}
function hintText(){
  const {id,side,loads}=state,g=orders[id];
  if(!side)return '農場側なら毎朝4袋を収穫し、パン屋側なら毎日3個を焼けるよ。'+(id===6?'最後は6個ちょうどにしてね。':'初日の注文と最後に残す種を見比べよう。');
  const now=calc(id,side,loads);
  if(now.win)return '今回の注文は達成済み。';
  let len=loads.length;
  while(len>=0){
    const plan=route(id,side,loads.slice(0,len));
    if(plan)return (len!==loads.length?(loads.length-len)+'手戻すと、':'')+(len+1)+'日目に'+plan[len]+'袋送る方法があるよ。'+(now.queue?'窯の前の小麦も翌日に使えるよ。':'');
    len--;
  }
  return side==='L'?'この配置では窯が追いつかないよ。パン屋のとなりに倉庫を置き直そう。':'この配置では種を残せないよ。農場のとなりに倉庫を置き直そう。';
}
function book(){
  if(practice){
    popup('練習の注文','<p>「'+orders[state.id].name+'」を練習中です。本編の進み具合は変わりません。</p>'+btn('restart','練習をやり直す')+'<a class="btn primary" href="'+home+'" >本編に戻る</a>');return;
  }
  const {done,id}=state;
  let html='<p>川辺の市場　'+done.length+' / 6　<small>達成すると街の記念品が増えます。</small></p>';
  for (const g of orders.slice(1)){
    const ok=unlocked(g.id,done),won=done.includes(g.id);
    html+='<button class="row" data-act="m'+g.id+'" '+(ok?'':'disabled')+'><b>'+num(g.id)+'</b>'+g.name+'<small>'+
      (won?'✓ '+g.gift:g.id===id?'進行中':ok?'挑戦する ›':g.id<=3?'橋の開通後':g.id<=5?'市を1件達成後':'04か05達成後')+'</small></button>';
  }
  if(unlocked(4,done))html+=btn('talk','ノヴァと注文を相談する');
  html+='<p><small>招待された注文を練習する（本編は変わりません）</small></p><div class="codes">'+orders.slice(1).map(g=>'<a href="?order='+num(g.id)+'&amp;v=1">'+num(g.id)+'</a>').join('')+'</div>';
  popup('注文帳',html);
}
function talk(){
  popup('ノヴァと相談','<p>「開店日に3個、全部で8個ほしい。でも畑に5袋残すのは難しいね。どちらを優先しよう？」</p>'+
    btn('m4','種を5袋残す　·　初日は2個')+btn('m5','初日3個を守る　·　種は4袋')+'<p><small>選ばなかった注文も後から遊べます。</small></p>');
}
function start(id){
  if(practice&&id!==state.id||!practice&&!unlocked(id,state.done))return;
  state=fresh(id,state.done);update();
}
function share(){
  const id=state.id;
  const url=new URL(location.href);url.search='';url.hash='';
  url.searchParams.set('order',num(id));url.searchParams.set('v','1');
  const local=['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.protocol==='file:';
  const pitch=id===6?'パンを6個ちょうど焼くには、あえて小麦を送らない日も必要？':'小麦を何袋送る？ AIのパン屋と3日間の注文に挑戦。';
  copyText='ASTRA ｜ '+orders[id].name+'　'+pitch+'\n'+url.href;
  const onDisk=url.protocol==='file:';
  if(onDisk)copyText='ASTRA ｜ '+orders[id].name+'　'+pitch+'\n注文番号 '+num(id)+' · ASTRAで同じ注文を選んでね。';
  popup('同じ注文に挑戦','<p>'+pitch+'</p><small>解答やプレイヤー情報は含みません。本編とは別の練習として開きます。</small><p><input readonly aria-label="練習リンク"></p>'+
    btn('copy','招待文をコピー','primary')+'<a class="btn" id="try">練習で開く</a>'+(onDisk?'<p><small>このHTMLファイルと注文番号を一緒に渡してください。ファイルの場所はコピーされません。</small></p>':local?'<p><small>開発中のため、リンクはこの端末専用です。</small></p>':'')+'<p role="status" id="notice"></p>','share');
  $('#try').href=url.href;$('dialog input').value=onDisk?'注文番号 '+num(id):url.href;
}
function help(){
  popup('遊び方','<p>あなたは農家、相棒のノヴァはパン屋です。3日で注文を満たして、畑に種を残しましょう。</p><p>① 倉庫で隣の施設を強化。橋はどちらでも1日3袋までです。</p><p>② 畑は1袋から開始。毎朝収穫し、0〜3袋を出荷します。1袋でパン1個。焼ききれない袋は翌日に回ります。</p><p>③ 初日と累計のパン、最終日の畑の残りを確認。未加工の小麦は種に含めません。収穫祭は合計6個ちょうど、未加工0袋です。</p><small>「↶」で一手戻せます。注文帳で別の依頼を選べます。</small>'+btn('close','盤面へ','primary'));
}
document.addEventListener('click',async e=>{
  const button=e.target.closest('button[data-act]');
  if(!button||button.disabled)return;
  const a=button.dataset.act;
  if(a==='sound'){await Sound.toggle(button);return;}
  if(Town.action(a))return;
  if(a==='L'||a==='R'){
    if(!state.loads.length){Sound.fx('build');state.side=a;update();$('.num').focus({preventScroll:true});}
  }else if(/^n[0-3]$/.test(a)){
    picked=Number(a[1]);render();$('[data-act="'+a+'"]').focus({preventScroll:true});
  }else if(/^m[1-6]$/.test(a)){
    const id=Number(a[1]);
    if(state.side&&state.loads.length<3&&!calc(state.id,state.side,state.loads).issues.length){
      if(id===state.id){closePopup();return;}
      popup('注文を変更','<p>今の途中経過を消して「'+orders[id].name+'」を始めますか？ 達成済みの記録は残ります。</p>'+btn('go'+id,'注文を変更する','primary')+btn('close','今の注文を続ける'));
    }else start(id);
  }else if(/^go[1-6]$/.test(a))start(Number(a[2]));
  else if(a==='send')dispatch();
  else if(a==='undo'){
    if(state.loads.length)state.loads.pop();else state.side=null;
    update();
  }else if(a==='reset')popup('配置をやり直す','<p>この注文の最初に戻ります。達成済みの記録は残ります。</p>'+btn('restart','やり直す','primary')+btn('close','続ける'));
  else if(a==='restart')start(state.id);
  else if(a==='account'){
    if(location.protocol==='file:')popup('ゲストでプレイ中','<p>ローカルファイルではゲストで遊べます。共通ログインはサイト版で利用できます。</p>');
    else {try{await import('./account.js');}catch{popup('ゲストでプレイ中','<p>ログインに接続できませんでした。</p>');return;}
    popup('参加アカウント','<p>ゲームの記録はこのブラウザ内に保存されます。アカウントへの同期はありません。</p><astra-account></astra-account>');}
  }else if(a==='hint')popup('ノヴァのヒント','<p>'+hintText()+'</p>'+btn('close','盤面へ','primary'));
  else if(a==='copy'){
    try{await navigator.clipboard.writeText(copyText);if(showing==='share')$('#notice').textContent='招待文をコピーしました。';}
    catch{if(showing==='share'){$('dialog input').select();$('#notice').textContent='選択したリンクを手動でコピーしてください。';}}
  }else ({close:closePopup,book,talk,help,share,result})[a]?.();
});
dialog.addEventListener('close',()=>{if(!dialog.open)$('#content').replaceChildren();});
window.addEventListener('pageshow',e=>{if(e.persisted)closePopup();});

for(let i=0;i<22;i++){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+((i*71+4)%98)+'%;top:'+((i*37+14)%92+6)+'%;animation-delay:-'+i*.71+'s';
  $('.glints').append(dot);
}
render();
