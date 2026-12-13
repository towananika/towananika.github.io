(()=>{
  if(practice||params.get('mode')==='fair')return;
  const D=Morning,entry=$('#daily'),keyBest='astra:morning:1';
  const labels={b:'パンにする',g:'小麦を売る',s:'明日に残す'};
  const icons={b:'loaf',g:'grain',s:'barn'};
  let date,moves,rival,record;
  const album=$('#album'),bookKey='astra:stamps:1';
  let book=D.ledger(null,D.today()),writable=true;
  function loadBook(){
    if(!writable)return;
    try{
      const now=D.today(),old=JSON.parse(localStorage.getItem(keyBest));
      const previous=old&&D.valid(old.date)&&old.date<=now&&D.codes.includes(old.moves)?old.date:null;
      const raw=JSON.parse(localStorage.getItem(bookKey));
      book=D.ledger(raw,now);
      if(!raw&&previous)book=D.ledger(null,previous,previous);
    }catch{writable=false;}
  }
  function paint(){
    document.body.dataset.awning=book.color;
    album.textContent='朝市手帳 '+book.days.length+'/7';
  }
  function saveBook(){
    if(writable)try{localStorage.setItem(bookKey,JSON.stringify(book));}catch{writable=false;}
    paint();
  }
  function stamps(){
    const n=book.days.length,next=D.awnings.find(([,count])=>count>n);
    return '<div class="stamps" aria-label="朝市スタンプ '+n+'個">'+
      Array.from({length:7},(_,i)=>'<i class="'+(i<n?'ink':'')+'">'+(i<n?'✦':i+1)+'</i>').join('')+
      '</div><small class="amnote">'+(!writable?'保存できないため今回のみ。':'')+
      (next?'あと'+(next[1]-n)+'日で「'+next[0]+'」の屋根':'全4色の屋根がそろいました！')+'</small>';
  }
  function showBook(){
    popup('朝市手帳', '<p>その日の朝市を最後まで遊ぶと、1日1個スタンプが押されます。お休みしても消えません。</p>'+stamps()+
      '<h3>直売所の屋根を選ぶ</h3><div class="roofs">'+D.awnings.map(([name,count],i)=>
        '<button data-morning="roof'+i+'" aria-pressed="'+(book.color===i)+'" '+(count>book.days.length?'disabled':'')+'><svg class="roof'+i+'"><use href="#produce"/></svg>'+name+'<small>'+(count>book.days.length?count+'日で解放':i===book.color?'使用中':'変更する')+'</small></button>').join('')+
      '</div><button class="btn primary" data-morning="today">今日の朝市へ</button><button class="btn" data-morning="town">街に戻る</button><small>日本時間の午前0時に更新。屋根の色で売値は変わりません。</small>','album');
  }
  entry.hidden=album.hidden=false;
  loadBook();paint();
  album.addEventListener('click',showBook);
  window.addEventListener('storage',e=>{if(e.key===bookKey){loadBook();paint();}});
  function start(invite){
    date=D.today();moves='';rival=null;loadBook();
    if(invite&&params.get('v')==='1'&&D.valid(params.get('day'))){
      date=params.get('day');
      const code=params.get('play');
      if(D.codes.includes(code))rival=D.play(date,code).total;
    }
    record=null;
    try{
      const prev=JSON.parse(localStorage.getItem(keyBest));
      if(prev?.date===date&&D.codes.includes(prev.moves))record=D.play(date,prev.moves).total;
    }catch{}
    draw();
  }
  function shareResult(total){
    const url=new URL(location.href);url.search='';url.hash='';
    url.searchParams.set('mode','daily');url.searchParams.set('v','1');
    url.searchParams.set('day',date);url.searchParams.set('play',moves);
    const disk=url.protocol==='file:';
    const link=disk?'https://towananika.github.io/play/astra/'+url.search:url.href;
    copyText='ASTRA 日替わり朝市 '+date+' ｜ 3日間で'+total+'枚。あなたならいくら稼げる？'+'\n'+link;
    popup('同じ相場に招待','<p>'+(disk?'公開版の同じ相場へ招待します。端末のファイル名は含みません。':'日付と3手を共有します。相手は同じ相場であなたの売上に挑戦できます。街の記録は含みません。')+'</p><textarea readonly rows="5" aria-label="招待文"></textarea>'+btn('copy','招待文とリンクをコピー','primary')+'<p id="notice" role="status"></p><button class="btn" data-morning="back">結果へ戻る</button>','share');
    $('dialog textarea').value=copyText;
  }
  function draw(){
    const {total,rates,choices,log,bags}=D.play(date,moves),step=moves.length;
    const target=rival!==null?'相手 '+rival+'枚':record!==null?'自己ベスト '+record+'枚':'目標 '+Math.ceil(D.best(date)*.85)+'枚';
    let html='<div class="morning"><div class="amhero"><small>'+date+'　｜　'+target+'</small><b>売上 '+total+'枚</b></div>';
    if(choices){
      html+='<p>毎朝、小麦が3袋。3日間でいくら稼げる？</p><div class="quotes">'+rates.map((r,i)=>'<div class="'+(i===step?'now':'')+'"><b>'+ (i+1)+'日目</b><span>小麦 '+r.grain+'枚</span><span>パン '+r.bread+'枚</span></div>').join('')+'</div>'+
        '<h3>'+ (step+1)+'日目　小麦'+bags+'袋をどうする？</h3>';
      for(const [move,result] of Object.entries(choices)){
        const desc=move==='b'?'パン2個＋注文4枚・残り直売':move==='g'?bags+'袋を全部直売':'明日は合計'+(bags+3)+'袋';
        html+='<button class="amchoice" data-morning="'+move+'"><i class="food '+icons[move]+'"></i><span>'+labels[move]+'<small>'+desc+'</small></span><b>＋'+result.income+'枚</b></button>';
      }
      html+='<small class="amnote">'+(step?'前日 ＋'+log[step-1].income+'枚　':'')+'選ぶと1日進みます。街のセーブは変わりません。</small>';
    }else{
      const best=D.best(date);
      const result=rival!==null?(total===rival?'引き分け！':total>rival?'相手に'+(total-rival)+'枚差で勝利！':'相手まであと'+(rival-total)+'枚'):total===best?'最高売上を達成！':total>=Math.ceil(best*.85)?'目標達成！':'もう一度挑戦しよう';
      let saved=false;
      const current=date===D.today();
      const count=book.days.length;
      if(current){
        book=D.ledger(book,date,date);
        saveBook();
      }
      if(current){
        try{
          if(record===null||total>record)localStorage.setItem(keyBest,JSON.stringify({date,moves}));
          record=Math.max(record||0,total);saved=true;
        }catch{}
      }
      html+='<h3>'+result+'</h3><div class="quotes">'+log.map((r,i)=>'<div><b>'+(i+1)+'日目</b><span>'+labels[moves[i]]+'</span><span>＋'+r.income+'枚</span></div>').join('')+'</div><p>最高売上 '+best+'枚'+(saved?'　自己ベスト '+record+'枚':'')+'</p>'+
        (current?stamps():'<button class="btn" data-morning="today">今日の朝市でスタンプを集める</button>')+
        '<button class="btn primary" data-morning="town">'+(current&&count!==book.days.length&&D.awnings.some(([,n])=>n===book.days.length)?'街で「'+D.awnings[book.color][0]+'」の屋根を見る':'街づくりへ')+'</button>'+
        '<div class="again"><button class="btn" data-morning="share">友達と比べる</button><button class="btn" data-morning="retry">もう一度</button></div>';
    }
    popup('日替わり朝市',html+'</div>','morning');
    $('#content .morning').setAttribute('aria-live','polite');
    $('#content button').focus({preventScroll:true});
  }
  entry.addEventListener('click',()=>start(false));
  dialog.addEventListener('click',e=>{
    const button=e.target.closest('[data-morning]');
    if(!button||!button.isConnected)return;
    const a=button.dataset.morning;
    if(a==='today'){start(false);return;}
    if(/^roof[0-3]$/.test(a)){
      const i=Number(a.at(-1));
      if(book.days.length>=D.awnings[i][1]){book.color=i;saveBook();showBook();}
      return;
    }
    if(a==='town'){
      Town.action('town');
      if(params.get('mode')==='daily'&&location.protocol!=='file:')history.replaceState(null,'',location.pathname);
      if(book.days.length){
        const stall=$('.stall');
        if(!matchMedia('(prefers-reduced-motion:reduce)').matches)stall.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],650);
      }
      return;
    }
    if(a==='share'){shareResult(D.play(date,moves).total);return;}
    if(a==='retry')moves='';
    if(Object.hasOwn(labels,a)){moves+=a;Sound.fx('tap');}
    draw();
  });
  if(params.get('mode')==='daily')start(true);
})();
