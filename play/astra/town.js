const Town=(()=>{
  const challenge=params.get('mode')==='fair'&&params.get('v')==='1'&&!practice;
  const M=Market,slot='astra:valley:1',modeKey='astra:mode';
  let world=M.initial(),active=false,saveOK=true,amount=null,keep=false,custom=false,canUndo=null;
  const dom=sel=>document.querySelector(sel);
  function store(){
    if(!saveOK||challenge)return;
    try{localStorage.setItem(slot,JSON.stringify(world));}catch{saveOK=false;}
  }
  function switchTo(next){
    if(practice||challenge){location.href=home;return;}
    active=next;
    try{localStorage.setItem(modeKey,active?'town':'orders');}catch{}
    closePopup();
    document.body.classList.toggle('town',active);
    for(const name of ['town','orders'])dom('[data-act="'+name+'"]').setAttribute('aria-pressed',String(active===(name==='town')));
    dom('#scenery').replaceChildren();
    dom('#parcel').replaceChildren();
    dom('#harvestFx').replaceChildren();
    dom('#land').classList.remove('festival');
    dom('nav [data-act=book] span').textContent=active?'週報':'注文帳';
    for(const [key,label] of [['book',active?'週報':'注文帳'],['share',active?'街の記録を共有':'同じ注文を共有']]){
      const node=dom('nav [data-act='+key+']');
      node.setAttribute('aria-label',label);node.title=label;
    }
    dom('[data-act=hint]').classList.remove('guide');
    if(active){draw();return;}
    dom('[data-act=offer]').hidden=true;
    dom('[data-act=hint]').textContent='ヒント';
    dom('[data-act=reset]').textContent='配置からやり直す';
    dom('.farm').textContent='農場';dom('.oven').textContent='パン屋';dom('.bridge').textContent='橋';
    dom('.tile.left').setAttribute('aria-label','農場側に共同倉庫を置く');
    dom('.tile.right').setAttribute('aria-label','パン屋側に共同倉庫を置く');
    dom('.goals').setAttribute('aria-label','注文の条件');
    render();
  }
  function advice(s,q){
    const next=M.quote(s,1);
    if(s.deal)return q.max<q.request?'小口の注文でも設備が足りないね。整備するか、相談を取り消してね。':'小口なら'+q.request+'個で信頼が上がるよ。ボーナスは1枚だよ。';
    if(challenge&&s.day===7)return '今日が最終日！ 備蓄は売上に入らないよ。';
    if(s.day===1)return '小麦1袋でパン1個。今日は2個の注文だよ。「パンにする」を選んでみよう！';
    if(s.day===2&&!M.rank(s)&&s.coins>=M.cost(s,0))return '「街の整備」で農場を広げてみよう。18枚で今日から毎朝の収穫が1袋増えるよ。';
    if(s.day===2)return '今日は小麦のまま売ると高く売れるよ。パンなら注文を達成して信頼が増えるよ。';
    if(q.request>q.max){
      const place=q.road<=q.fire?'橋':'窯';
      return '注文は'+q.request+'個、今は'+q.max+'個まで。'+(!s.used&&q.request===q.max+1?'今日は小口の注文に変えようか？':place+'を整備するか、直売を使おう。');
    }
    if(q.assist)return '注文は'+q.request+'個。今日はぼくが'+q.assist+'を手伝うよ！ '+q.max+'袋まで送れるよ。';
    if(q.price>q.bread)return '今日は小麦が高いね。注文のボーナスと直売の金額を比べてみて。';
    if(next.price>q.price+1)return '明日は小麦が1袋'+next.price+'枚になるよ。余った分を取っておく？';
    return 'パンを'+q.request+'個届けると、ふたりの注文ボーナスが'+q.bonus+'枚もらえるよ。';
  }
  function status(){
    const s=world,q=M.quote(s),rank=M.rank(s);
    const no=s.report?.number||M.weekNo(s), day=s.report?7:((s.day-1)%7)+1;
    const fest=!s.report&&q.festival;
    const festivalTitle=fest?(fest==='bread'?'パン祭り　パン1個＋1枚':'豊穣祭　収穫＋1袋')+'（残り'+(s.festival.end-s.day+1)+'日）':'';
    dom('#sites').hidden=!!s.report;
    dom('#weekly').innerHTML='<strong>'+ (festivalTitle||(s.day===1?'あなたは小麦農家。AIのパン屋と街を育てよう！':'7日間の目標'))+'</strong><span>'+
      M.goals(no).map(([,target,unit,key],i)=>(s.week[key]>=target?'★':'☆')+['注文','パン','売上'][i]+' '+s.week[key]+'/'+target+unit).join('　')+'</span>';
    dom('[data-act=hint]').classList.toggle('guide',s.day===2&&!rank&&s.coins>=M.cost(s,0)&&!s.deal);
    dom('#chapter').textContent=challenge?'7日対決':'第'+no+'週';
    dom('#name').textContent=s.report?'市場の週報':q.name;
    dom('#day').innerHTML=day+'日目 <small>／ 7日</small>';
    dom('.goals').setAttribute('aria-label','街の台帳');
    dom('#targets').innerHTML=goal('coin','所持コイン',s.coins+'枚')+
      goal('grain',s.report?'備蓄':'使える小麦',(s.report?s.stock:q.supply)+'袋')+
      goal('loaf',s.report?'週のパン':'共同注文',s.report?s.week.baked+'個':q.request+'個')+
      goal('heart','信頼',s.trust+'回');
    const lv=s.levels;
    dom('.farm').textContent='農場 '+(1+lv[0]);
    dom('.bridge').textContent='橋 '+(1+lv[2]);
    dom('.oven').textContent='窯 '+(1+lv[3]);
    dom('#stock').textContent='収穫 ＋'+q.harvest+'袋';
    dom('#limit').textContent='輸送 '+(q.road+Number(q.assist==='荷車'))+'袋';
    dom('#capacity').textContent='窯 '+(q.fire+Number(q.assist==='窯'))+'個';
    for(const tile of document.querySelectorAll('.tile')){
      const left=tile.dataset.act==='L';
      tile.classList.toggle('empty',!left);tile.classList.toggle('built',left);
      tile.disabled=!!s.report;tile.removeAttribute('aria-pressed');
      tile.querySelector('.sign').textContent=left?'備蓄 '+s.stock+' / 6':'直売所 '+(1+lv[1]);
      tile.setAttribute('aria-label',left?'備蓄と農場の整備':'直売所の整備');
    }
    dom('.lights').hidden=true;
    dom('#land').classList.toggle('festival',day===7);
    dom('#scenery').innerHTML=(fest?'<div class="festo '+fest+'"><i></i><i></i><i></i><i></i><i></i></div>':'')+lv.map((v,i)=>v?'<div class="pennant pennant'+i+'">'+'✦'.repeat(v)+'</div>':'').join('')+
      (!fest&&rank>=3?'<div class="garland">◆　◆　◆　◆　◆　◆　◆</div>':'')+
      (rank>=6?'<span class="lantern west"></span><span class="lantern east"></span>':'');
    dom('[data-act=offer]').hidden=!!s.report||s.used;
    dom('[data-act=offer]').textContent=s.deal?'相談中':'相談';
    dom('[data-act=hint]').hidden=!!s.report;
    dom('[data-act=hint]').textContent='街の整備';
    dom('[data-act=reset]').hidden=false;
    dom('[data-act=reset]').textContent='取引履歴';
    dom('#save').textContent=challenge?'7日対決　·　本編とは別の記録':'街 Lv.'+(1+rank)+'　·　'+(saveOK?'この端末に自動保存':'保存できないため今回のみ');
  }
  function draw(){
    const s=world,q=M.quote(s);
    status();
    const feedback=dom('#feedback');
    feedback.className='';
    if(s.report){
      dom('#prices').textContent='';dom('#receipt').textContent='';
      dom('#message').textContent='第'+s.report.number+'週はパンを'+s.week.baked+'個販売。'+(challenge?'友だちと売上を比べてみよう！':'次の週にもコインと街を引き継げるよ。');
      dom('#choices').innerHTML='<div class="bar">'+btn('book','週報を見る')+nextButton()+'</div>';
      feedback.textContent='週間売上 '+s.week.earned+'枚　 ·　共同注文 '+s.week.met+'件';
      return;
    }
    if(amount!==null)amount=Math.min(amount,q.max);
    const t=amount===null?null:M.trade(s,amount,keep);
    const plans=[M.trade(s,q.max,false),M.trade(s,0,false),M.trade(s,0,true)];
    const finalDay=challenge&&s.day===7;
    const tomorrow=M.quote(s,1).price;
    const best=Math.max(...plans.map(x=>x.income));
    const titles=['パンにする','小麦を売る','明日に残す'];
    const icons=['loaf','grain','barn'];
    const cards=plans.map((x,i)=>{
      const chosen=t&&x.n===amount&&keep===(i===2);
      const detail=i===0?'パン'+x.n+'個'+(x.traded?'・直売'+x.traded+'袋':''):
        i===1?'全'+x.traded+'袋を直売':x.stock+'袋を備蓄'+(x.traded?'・直売'+x.traded+'袋':'');
      const benefit=x.met?'信頼＋1':i===2?(finalDay?'最終日':'明日'+tomorrow+'枚/袋'):i===0?'注文まであと'+(q.request-x.n)+'個':'すぐに換金';
      return '<button class="plan" data-act="plan'+i+'" aria-pressed="'+!!chosen+'">'+
        '<i aria-hidden="true" class="food '+icons[i]+'"></i><span><b>'+titles[i]+'</b><small>'+detail+'</small></span>'+
        '<span class="return"><b>＋'+x.income+'枚</b><small>'+(chosen?'✓ 選択中':x.income===best?'売上トップ':benefit)+'</small></span></button>';
    }).join('');
    const opts=custom?Array.from({length:q.max+1},(_,n)=>'<button data-act="bags'+n+'" class="num" aria-label="'+n+'袋" aria-pressed="'+(amount===n)+'">'+n+'</button>').join(''):'';
    const adjust=custom?'<div class="bar townbar"><span class="prompt">パン屋に送る袋数</span>'+opts+
      '<button data-act="keep" class="keep" aria-pressed="'+keep+'">余りを'+(keep?'備蓄':'直売')+' ⇄</button></div>':'';
    dom('#choices').innerHTML='<div class="plans">'+cards+'</div>'+adjust+
      '<div class="checkout"><button class="fine" data-act="fine" aria-expanded="'+custom+'">'+(custom?'調整を閉じる':'袋数を調整')+'</button>'+
      '<button data-act="trade" class="btn primary" '+(!t?'disabled':'')+'>'+(t?'確定して'+(s.day%7?'翌日へ':'週報へ')+'　＋'+t.income+'枚':'小麦の使い道を選ぼう')+'</button></div>';
    dom('#message').textContent=!t?advice(s,q):[
      t.n?'パン'+t.n+'個で'+t.n*q.bread+'枚':'',
      t.traded?'直売'+t.traded+'袋で'+t.traded*q.price+'枚':'',
      t.stock?(finalDay?'最終日の備蓄は得点なし':'備蓄'+t.stock+'袋を明日売ると'+t.stock*tomorrow+'枚'):'',
      t.met?'注文達成で＋'+t.bonus+'枚と信頼＋1':'今日は注文未達'
    ].filter(Boolean).join('、')+'。';
    feedback.textContent=t?'所持コイン '+s.coins+' → '+(s.coins+t.income)+'枚　｜　備蓄 '+t.stock+'袋　｜　信頼 '+(s.trust+t.met)+'回':
      custom?'小麦を何袋パンにする？ 余りは直売と備蓄を切り替えられます。':'確定するまで何度でも選び直せます。';
    dom('#prices').textContent='パン1個 '+q.bread+'枚　/　小麦1袋 '+q.price+'枚　/　注文 ＋'+q.bonus+'枚';
    dom('#receipt').textContent=s.last?'昨日の売上 ＋'+s.last.income+'枚'+(s.last.met?'　信頼 ＋1':''):challenge?'目標　7日で星3つ':'★を集めて来週はお祭り';
  }
  function flash(text,side){
    const fx=dom('#harvestFx');
    fx.innerHTML='<b class="'+side+'">'+text+'</b>';
  }
  function purchase(k){
    const before=M.quote(world);
    world=M.build(world,k);
    amount=null;keep=false;
    canUndo=null;
    store();closePopup();draw();Sound.fx('build');
    dom('#message').textContent=M.assets[k][0]+'を整備したよ！ '+comparison(k,before,M.quote(world));
    flash(M.assets[k][0]+' Lv.'+(world.levels[k]+1),'build');
  }
  function propose(){
    const q=M.quote(world),alt=M.quote(M.negotiate(world));
    const terms=x=>x.request+'個・ボーナス'+x.bonus+'枚';
    popup('ノヴァと相談','<p>「週に一度だけ、注文を1個減らせるよ。ボーナスは減るけれど、信頼は同じように増えるよ」</p>'+
      '<p>現在　'+terms(q)+'<br>変更後　'+terms(alt)+'</p>'+
      '<p><small>小口のまま取引を確定すると、今週の相談枠を使います。確定前なら元に戻せます。</small></p>'+
      btn('negotiate',world.deal?'通常の注文に戻す':'小口の注文に変更','primary')+btn('close','そのままにする'));
  }
  function comparison(k,q,after){
    const field=['harvest','price','road','fire'][k],unit=['袋','枚','袋','個'][k];
    const change=['今朝の収穫','小麦の単価','橋の輸送力','窯の容量'][k]+' '+q[field]+' → '+after[field]+unit;
    if(k<2)return change;
    return change+'。'+(q.max===after.max?'今日焼ける数は'+q.max+'個のまま。':'今日焼ける数は'+q.max+' → '+after.max+'個。');
  }
  function inspect(k){
    const s=world,cost=M.cost(s,k),q=M.quote(s);
    let html='<p>'+M.assets[k][1]+'</p>';
    if(cost){
      const trial=M.build({...s,coins:Math.max(cost,s.coins)},k);
      const after=M.quote(trial);
      const best=x=>Math.max(...Array.from({length:M.quote(x).max+1},(_,i)=>M.trade(x,i,false).income));
      html+='<div class="forecast">'+comparison(k,q,after)+'<br>今日の最高売上　'+best(s)+' → '+best(trial)+'枚</div>';
      html+=cost<=s.coins?'<p>所持コイン　'+s.coins+' → '+(s.coins-cost)+'枚</p><small>整備後は前日の取引を戻せません。</small>'+btn('build'+k,cost+'枚で整備する','primary'):'<p>費用は'+cost+'枚。あと'+(cost-s.coins)+'枚で整備できます。</p>';
    }else html='<p>最高レベルに到達しました。</p>';
    popup(M.assets[k][0]+' Lv.'+(1+s.levels[k]),html+btn('hint','ほかの施設を見る'));
  }
  function invest(){
    const s=world;
    let html='<div class="stats">街 Lv.'+(1+M.rank(s))+'　所持コイン '+s.coins+'枚</div><p>施設を選んで、整備前後の違いを見よう。</p>';
    M.assets.forEach(([title,effect],i)=>{
      const cost=M.cost(s,i);
      html+='<button class="row buildrow" data-act="inspect'+i+'"><span>'+title+' Lv.'+(1+s.levels[i])+'<br><small>'+effect+'</small></span><b>'+(cost?cost+'枚':'最大')+' ›</b></button>';
    });
    popup('街の整備',html);
  }
  function chooseFestival(){
    popup('来週のお祭り','<p>獲得した星は'+world.report.stars+'個。来週の最初の'+world.report.stars+'日間、街に特別な効果がつくよ。</p>'+
      btn('festbread','パン祭り　パン1個につき＋1枚','primary')+
      btn('festgrain','豊穣祭　毎朝の小麦＋1袋','primary')+btn('book','週報に戻る'));
  }
  function nextButton(){
    return challenge?'<a class="btn primary" href="'+home+'">自分の街へ</a>':btn('continue',world.report.stars?'来週のお祭りを選ぶ':'この街で次の週へ','primary');
  }
  function report(){
    const s=world,w=s.week,no=s.report?.number||M.weekNo(s);
    const stars=M.goals(no).map(([label,target,unit,k])=>'<div class="row"><b>'+(w[k]>=target?'★':'☆')+'</b>'+label+'<small>'+w[k]+' / '+target+unit+'</small></div>').join('');
    const html='<div class="stats">売上 '+w.earned+'枚　整備費 '+w.spent+'枚</div><p>週の目標</p>'+stars+
      '<p>小麦の直売は'+w.traded+'袋。信頼が3回増えるたびに、共同注文のボーナスが1枚増えます（最大8枚）。</p>'+
      (!challenge?'<p class="festivalNote">★ 1つにつき来週のお祭りが1日増えます。</p>':'')+(s.report?nextButton():btn('close','市場に戻る','primary'))+btn('share','街の記録を共有');
    popup('第'+no+'週の'+(s.report?'結果　'+'★'.repeat(s.report.stars)+'☆'.repeat(3-s.report.stars):'目標'),html);
  }
  function history(){
    const s=world;
    let html=s.log.length?'':'<p>最初の取引を確定すると、直近7日の売上を確認できます。</p>';
    html+=s.log.map(t=>'<div class="row"><b>'+t.day+'日</b>パン'+t.n+'個・直売'+t.traded+'袋<small>＋'+t.income+'枚</small></div>').join('');
    if(canUndo)html+=btn('untrade','直前の取引を戻す');
    popup('取引履歴',html+'<small>戻せるのは同じ画面で整備や週の更新をする前の1日分です。</small>');
  }
  function shareTown(){
    const s=world, no=s.report?.number||M.weekNo(s);
    const line='ASTRA ｜ 川辺の市場　街 Lv.'+(M.rank(s)+1)+'・第'+no+'週の売上 '+s.week.earned+'枚。パンを'+s.week.baked+'個届けました。あなたなら小麦を売る？ パンにする？';
    const url=new URL(location.href);url.search='?mode=fair&v=1';url.hash='';
    const disk=url.protocol==='file:';
    copyText=line+' 新しい街で、コイン12枚から7日間の挑戦！'+(disk?' ASTRAの共有メニューから「7日対決」を選んでね。':'\n'+url.href);
    popup('街の記録を共有','<p>'+line+'</p><p><input aria-label="共有する記録" readonly></p>'+btn('copy','記録をコピー','primary')+
      '<p><small>'+(disk?'遊んでもらうにはHTMLファイルも一緒に渡してください。':'招待リンクはコイン12枚で始める7日対決を開きます。')+' 街のデータは渡りません。</small></p><a class="btn" id="fair">7日対決を最初から遊ぶ</a><small>本編と独立した1週間です。対決中の進行は保存されません。</small><p role="status" id="notice"></p>','share');
    dom('#fair').href=url.href;
    dom('dialog input').value=copyText;
  }
  function guide(){
    popup('街づくりの遊び方','<p>あなたは農家。AIのノヴァとパンを売り、7日間で星3つを目指しましょう。</p><p>① 3つの使い道を押して、売上と信頼を比べましょう。確定すると1日が終わります。橋と窯の上限まで、1袋をパン1個にできます。共同注文の個数以上ならボーナスと信頼が増えます。</p><p>② 「パンにする」は焼けるだけ焼いて残りを直売。「袋数を調整」なら一部をパンにして残りを備蓄できます。備蓄は最大6袋で、超えた分は自動で売ります。明日の単価はパン'+M.quote(world,1).bread+'枚、小麦'+M.quote(world,1).price+'枚です。</p><p>③ 売上を街の整備に使います。施設を押すと整備前後の売上を比べられます。週の目標を達成すると、星1つにつき翌週1日間、パン祭りか豊穣祭を開けます。取引履歴から直前の1日を戻せます。</p><small>コインはゲーム専用です。現金取引やオンライン対戦はありません。</small>'+btn('close','市場へ','primary'));
  }
  function action(a){
    if(a==='town'||a==='orders'){switchTo(a==='town');return true;}
    if(!active)return false;
    if(['close','copy','account','sound'].includes(a))return false;
    if(/^plan[0-2]$/.test(a)){
      amount=a==='plan0'?M.quote(world).max:0;
      keep=a==='plan2';draw();dom('[data-act="'+a+'"]').focus({preventScroll:true});Sound.fx('tap');
    }else if(a==='fine'){
      custom=!custom;draw();dom('[data-act=fine]').focus({preventScroll:true});
    }else if(/^bags[0-5]$/.test(a)){
      amount=Number(a.slice(-1));draw();dom('[data-act="'+a+'"]').focus({preventScroll:true});Sound.fx('tap');
    }else if(a==='keep'){
      keep=!keep;draw();dom('[data-act=keep]').focus({preventScroll:true});
    }else if(a==='trade'&&amount!==null&&!world.report){
      canUndo=world;
      world=M.settle(world,amount,keep);
      const t=world.last;
      amount=null;keep=false;custom=false;store();draw();
      Sound.fx(world.report?'win':'send');
      ship(t.n);flash('＋'+t.income+' 枚','earned');
      if(world.report)report();
    }else if(a==='offer')propose();
    else if(a==='negotiate'){
      world=M.negotiate(world);amount=null;keep=false;store();closePopup();draw();Sound.fx('tap');
    }else if(a==='untrade'&&canUndo){
      world=canUndo;canUndo=null;amount=null;store();closePopup();draw();dom('#harvestFx').replaceChildren();
    }else if(a==='continue'&&world.report?.stars&&!challenge){
      chooseFestival();
    }else if((a==='continue'||a==='festbread'||a==='festgrain')&&world.report&&!challenge){
      world=M.resume(world,a==='continue'?null:a.slice(4));canUndo=null;amount=null;store();closePopup();draw();
    }else if(a==='R'&&!world.report)inspect(1);
    else if(/^(site|inspect)[0-3]$/.test(a)&&!world.report)inspect(Number(a.at(-1)));
    else if(['L','hint'].includes(a)&&!world.report)invest();
    else if(/^build[0-3]$/.test(a))purchase(Number(a.at(-1)));
    else if(a==='book')report();
    else if(a==='help')guide();
    else if(a==='share')shareTown();
    else if(a==='reset')history();
    return true;
  }
  function init(){
    let mode='town';
    try{
      const raw=localStorage.getItem(slot);
      if(raw!==null){const s=M.restore(JSON.parse(raw));if(s)world=s;else saveOK=false;}
      mode=localStorage.getItem(modeKey)||(localStorage.getItem(key)?'orders':'town');
    }catch{saveOK=false;}
    if(practice){dom('.modes').hidden=true;return;}
    if(challenge){
      world=M.initial();active=true;
      dom('.modes').innerHTML='<a class="back" href="'+home+'">本編へ</a>';
      document.body.classList.add('town');
      dom('nav [data-act=book] span').textContent='週報';
      dom('nav [data-act=book]').setAttribute('aria-label','週報');
      dom('nav [data-act=book]').title='週報';
      dom('nav [data-act=share]').title='街の記録を共有';
      dom('nav [data-act=share]').setAttribute('aria-label','街の記録を共有');
      draw();return;
    }
    switchTo((params.get('mode')||mode)!=='orders');
  }
  return {action,init};
})();
Town.init();
