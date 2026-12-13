/* Version 1 of the three-turn challenge. Links carry moves, never a claimed score. */
const Morning=(()=>{
  const today=(ms=Date.now())=>new Date(ms+9*3600000).toISOString().slice(0,10);
  const valid=date=>typeof date==='string'&&/^20\d\d-\d\d-\d\d$/.test(date)&&
    Number.isFinite(Date.parse(date))&&new Date(date).toISOString().startsWith(date);
  function prices(date){
    if(!valid(date))throw Error('Invalid date');
    let seed=(Date.parse(date)/86400000)^0x2fd170;
    const roll=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>16};
    const wheat=[1+roll()%3,4+roll()%2,6+roll()%3];
    // A high price on day 2 or 3 gives storage a purpose.
    if(roll()%2)[wheat[1],wheat[2]]=[wheat[2],wheat[1]];
    return wheat.map(grain=>({grain,bread:2+roll()%6}));
  }
  function play(date,moves=''){
    if(typeof moves!=='string'||!/^([bgs]{0,2}|[bgs]{2}[bg])$/.test(moves))throw Error('Invalid moves');
    const rates=prices(date),log=[];
    let stock=0,total=0,choices;
    for(let i=0;i<3;i++){
      const bags=stock+3,{grain,bread}=rates[i];
      choices={b:{income:bread*2+4+(bags-2)*grain,stock:0},g:{income:bags*grain,stock:0}};
      if(i<2)choices.s={income:0,stock:bags};
      if(i===moves.length)break;
      const turn=choices[moves[i]];
      total+=turn.income;stock=turn.stock;log.push(turn);
    }
    return {rates,total,log,choices:moves.length===3?null:choices,bags:stock+3};
  }
  const codes=[...'bgs'].flatMap(a=>[...'bgs'].flatMap(b=>[a+b+'b',a+b+'g']));
  function best(date){
    return Math.max(...codes.map(code=>play(date,code).total));
  }
  return {today,valid,play,best,codes};
})();
if(typeof module!=='undefined')module.exports=Morning;
