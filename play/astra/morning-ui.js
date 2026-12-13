(()=>{
  if(practice||params.get('mode')==='fair')return;
  const D=Morning,entry=$('#daily'),keyBest='astra:morning:1';
  const labels={b:'パンにする',g:'小麦を売る',s:'明日に残す'};
  const icons={b:'loaf',g:'grain',s:'barn'};
  let date,moves,rival,record;
  entry.hidden=false;
  function start(invite){
    date=D.today();moves='';rival=null;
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
    copyText='ASTRA 日替わり朝市 '+date+' ｜ 3日間で'+total+'枚。あなたならいくら稼げる？'+(disk?' 同じ日の朝市に挑戦！':'\n'+url.href);
    popup('同じ相場に招待','<p>'+(disk?'単体版では結果の文章だけをコピーできます。':'日付と3手を共有します。相手は同じ相場であなたの売上に挑戦できます。街の記録は含みません。')+'</p><textarea readonly rows="5" aria-label="招待文"></textarea>'+btn('copy',disk?'結果をコピー':'招待文とリンクをコピー','primary')+'<p id="notice" role="status"></p><button class="btn" data-morning="back">結果へ戻る</button>','share');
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
      if(date===D.today()){
        try{
          if(record===null||total>record)localStorage.setItem(keyBest,JSON.stringify({date,moves}));
          record=Math.max(record||0,total);saved=true;
        }catch{}
      }
      html+='<h3>'+result+'</h3><div class="quotes">'+log.map((r,i)=>'<div><b>'+(i+1)+'日目</b><span>'+labels[moves[i]]+'</span><span>＋'+r.income+'枚</span></div>').join('')+'</div><p>最高売上 '+best+'枚'+(saved?'　自己ベスト '+record+'枚':'')+'</p>'+
        '<button class="btn primary" data-morning="share">友達と比べる</button><button class="btn" data-morning="retry">同じ相場でもう一度</button><button class="btn" data-morning="town">街づくりへ</button>';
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
    if(a==='town'){Town.action('town');return;}
    if(a==='share'){shareResult(D.play(date,moves).total);return;}
    if(a==='retry')moves='';
    if(Object.hasOwn(labels,a)){moves+=a;Sound.fx('tap');}
    draw();
  });
  if(params.get('mode')==='daily')start(true);
})();
