/* The first chapter is deterministic. Save choices only, never totals. */
const Astra = (() => {
  const orders = [
    null,
    ['橋の開通',2,8,4,'橋の看板','川の向こうまで、焼きたてのパンを届けよう。'],
    ['種まき市',2,7,6,'川辺の花壇','次の種まきに、小麦をたっぷり残したいね。'],
    ['朝市',3,7,4,'朝市の屋台','初日に3人来るよ。開店に間に合わせよう。'],
    ['来年の畑',2,8,5,'風車','初日は2個で開店するよ。種は5袋残そう。'],
    ['開店祝い',3,8,4,'広場のテーブル','初日に3個並べよう。種は4袋で大丈夫。'],
    ['収穫祭',3,6,6,'星空の市場','予約は6人。余分に焼かずに、窯も空にしよう。']
  ].map((v,id)=>v && ({id,name:v[0],early:v[1],total:v[2],seed:v[3],gift:v[4],intro:v[5]}));
  function open(id,done) {
    return id===1 || (id<=3 ? done.includes(1) : id<=5 ? done.some(n=>n===2||n===3) : done.some(n=>n===4||n===5));
  }
  function rules(id,side) {
    const left=side==='L';
    return {farm:left?4:3,oven:left?2:3,assist:left?'窯':'畑',day:left&&orders[id].early===3?1:3};
  }
  function calc(id,side,loads) {
    const {farm,oven,assist,day}=rules(id,side);
    const goal=orders[id];
    let stock=1,queue=0,bread=0,early=0;
    const history=[];
    for (const [i,n] of loads.entries()) {
      const boost=i+1===day;
      const harvest=farm+(boost&&assist==='畑'?2:0);
      const cap=oven+(boost&&assist==='窯'?2:0);
      stock+=harvest-n;
      queue+=n;
      const made=Math.min(queue,cap);
      queue-=made;
      bread+=made;
      if (!i) early=made;
      history.push({stock,queue,bread,made,n,boost,harvest,cap});
    }
    const issues=[];
    if (loads.length && early<goal.early) issues.push('初日のパンがあと'+(goal.early-early)+'個必要');
    if (id===6 && bread>6) issues.push('予約よりパンが'+(bread-6)+'個多い');
    if (loads.length===3){
      if (bread<goal.total) issues.push('パンがあと'+(goal.total-bread)+'個必要');
      if (stock<goal.seed) issues.push('種があと'+(goal.seed-stock)+'袋必要');
      if (id===6 && queue) issues.push('窯の前に小麦が'+queue+'袋残っている');
    }
    return {stock,queue,bread,early,history,issues,win:loads.length===3&&!issues.length};
  }
  function fresh(id=1,done=[]) {return {id,side:null,loads:[],done};}
  function restore(obj){
    if(!obj || !Number.isInteger(obj.id) || !orders[obj.id] || !Array.isArray(obj.done) ||
       !Array.isArray(obj.loads) || obj.loads.length>3 || ![null,'L','R'].includes(obj.side) ||
       (!obj.side&&obj.loads.length) || !obj.loads.every(n=>Number.isInteger(n)&&n>=0&&n<=3)) return null;
    const done=[];
    for (const n of obj.done) {
      if(!Number.isInteger(n)||!orders[n]||done.includes(n)||!open(n,done))return null;
      done.push(n);
    }
    return open(obj.id,done)?{id:obj.id,side:obj.side,loads:obj.loads.slice(),done}:null;
  }
  // Only invoked when a player asks for a hint.
  function route(id,side,prefix) {
    if(prefix.length===3)return calc(id,side,prefix).win?prefix:null;
    for(const n of [2,3,1,0]){
      const path=route(id,side,[...prefix,n]);
      if(path)return path;
    }
    return null;
  }
  return {orders,open,rules,calc,restore,fresh,route};
})();
if(typeof module!=='undefined')module.exports=Astra;
