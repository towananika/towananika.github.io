/* Town uses whole bags and local coins only. The quote is fixed until settlement. */
const Market=(()=>{
  const assets=[
    ['農場','毎朝の収穫 ＋1袋',18],
    ['河畔の直売所','小麦の売値 ＋1枚',24],
    ['石橋','運べる量 ＋1袋',12],
    ['パン屋の窯','焼ける量 ＋1個',16]
  ];
  const calendar=[
    ['橋の朝市',2,5,2],['行商人の来訪',6,3,2],['小麦の豊作',1,5,3],
    ['学校の遠足',3,6,3],['港の定期市',7,3,2],['夜市の準備',2,4,4],['星灯りの祭り',3,6,4]
  ];
  const empty=()=>({earned:0,spent:0,baked:0,traded:0,met:0});
  const initial=()=>({day:1,festival:null,coins:12,stock:0,levels:[0,0,0,0],trust:0,used:false,deal:false,week:empty(),last:null,log:[],report:null});
  const weekNo=s=>Math.ceil(s.day/7);
  const rank=s=>s.levels.reduce((a,b)=>a+b,0);
  function quote(s,offset=0){
    const day=s.day+offset, index=(day-1)%7,cycle=Math.floor((day-1)/7);
    const [name,p,b,q]=calendar[index], [farm,stall,bridge,oven]=s.levels;
    const price=p+stall+(cycle&&index===cycle%6?1:0);
    const bread=b+((cycle+index)%4===1&&cycle>0?1:0);
    const reduced=s.deal&&offset===0;
    const request=Math.min(5,q+Math.min(2,cycle))-(reduced?1:0);
    const festival=s.festival&&day<=s.festival.end?s.festival.kind:null;
    const harvest=3+farm+(index===2?1:0)+Number(festival==='grain');
    const supply=s.stock+harvest;
    // Nova brings either transport or oven space to relieve today's bottleneck.
    const road=3+bridge, fire=2+oven;
    let assist='';
    if(request>Math.min(road,fire) && road!==fire)assist=road<fire?'荷車':'窯';
    const capacity=Math.min(road+(assist==='荷車'?1:0),fire+(assist==='窯'?1:0));
    const max=Math.min(capacity,supply);
    const bonus=reduced?1:4+Math.min(4,Math.floor(s.trust/3));
    return {name,festival,price,bread:bread+Number(festival==='bread'),request,harvest,supply,road,fire,max,assist,bonus};
  }
  function negotiate(s){
    if(s.used||s.report)throw Error('No offer');
    return {...s,deal:!s.deal};
  }
  function trade(s,n,keep){
    const q=quote(s);
    if(s.report||!Number.isInteger(n)||n<0||n>q.max||typeof keep!=='boolean')throw Error('Invalid shipment');
    const remains=q.supply-n,stock=keep?Math.min(remains,6):0;
    const traded=remains-stock,met=Number(n>=q.request);
    const income=n*q.bread+traded*q.price+met*q.bonus;
    return {stock,traded,met,income,n,price:q.price,bread:q.bread,bonus:met*q.bonus,day:s.day};
  }
  function settle(s,n,keep){
    const t=trade(s,n,keep),w=s.week;
    const week={...w,earned:w.earned+t.income,met:w.met+t.met,baked:w.baked+n,traded:w.traded+t.traded};
    const next={...s,coins:s.coins+t.income,day:s.day+1,used:s.used||s.deal,deal:false,trust:s.trust+t.met,week,
      stock:t.stock,last:t,log:[t,...s.log].slice(0,7)};
    if(s.day%7===0)next.report={...week,number:weekNo(s),stars:awards(week,weekNo(s))};
    return next;
  }
  function goals(number){
    const tier=Math.min(2,number-1);
    return [['共同注文',5,'件','met'],['焼いたパン',19+6*tier,'個','baked'],['売上',145+50*tier,'枚','earned']];
  }
  function awards(w,no){return goals(no).filter(([,target,,key])=>w[key]>=target).length;}
  function resume(s,kind=null){
    if(kind!==null&&(!s.report?.stars||!['grain','bread'].includes(kind)))throw Error('Invalid festival');
    const festival=kind?{kind,end:s.day+s.report.stars-1}:null;
    return s.report?{...s,festival,week:empty(),report:null,used:false,deal:false}:s;
  }
  function cost(s,k){
    return assets[k]&&s.levels[k]<3?assets[k][2]*[1,2,4][s.levels[k]]:null;
  }
  function build(s,k){
    const price=cost(s,k);
    if(s.report||!Number.isInteger(k)||!price||price>s.coins)throw Error('Invalid build');
    const levels=s.levels.slice();levels[k]++;
    return {...s,levels,coins:s.coins-price,week:{...s.week,spent:s.week.spent+price}};
  }
  function restore(s){
    const nat=n=>Number.isSafeInteger(n)&&n>=0&&n<1e12;
    const validWeek=w=>w&&Object.keys(empty()).every(k=>nat(w[k]));
    const validTrade=t=>t&&['stock','traded','met','income','n','price','bread','bonus','day'].every(k=>nat(t[k]));
    if(!s || ![s.deal,s.used].every(x=>x===undefined||typeof x==='boolean') || (s.deal&&(s.used||s.report)))return null;
    const f=s.festival;
    if(f!=null&&(!['grain','bread'].includes(f.kind)||!nat(f.end)||f.end<8||
       (f.end-1)%7>2||Math.ceil(f.end/7)!==(s.report?s.report.number:weekNo(s))))return null;
    return s&&nat(s.day)&&s.day>0&&nat(s.coins)&&nat(s.stock)&&s.stock<=6&&nat(s.trust)&&
      Array.isArray(s.levels)&&s.levels.length===4&&s.levels.every(n=>nat(n)&&n<=3)&&
      validWeek(s.week)&&(!s.last||validTrade(s.last))&&Array.isArray(s.log)&&s.log.length<=7&&s.log.every(validTrade)&&
      (s.report===null||(validWeek(s.report)&&s.day>1&&s.day%7===1&&s.report.number===weekNo(s)-1&&s.report.stars===awards(s.report,s.report.number)))?{...s,used:!!s.used,deal:!!s.deal}:null;
  }
  return {initial,quote,negotiate,trade,settle,cost,build,resume,assets,goals,weekNo,rank,restore};
})();
if(typeof module!=='undefined')module.exports=Market;

