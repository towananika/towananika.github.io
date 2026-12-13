/* bmw 区域の画面（下書きは ChatGPT、Claude が直して入れた）。⋯その他 の 🗺️区域 で開く小さな窓に置く。
 * No HTML ids are assumed. Mount once inside the existing 'その他' panel.
 * opts: {container,canvas,getCity,toTile,tileRect,redraw[,isOpen]}
 * toTile(event) -> tile index or null; tileRect(i) -> {x,y,w,h} in the draw context's
 * coordinates (or null for offscreen); redraw() -> existing draw request.
 * isOpen() -> whether the Other/zone UI is active; if omitted, panel visibility is used.
 * Call returned draw(ctx) AFTER base map and BEFORE any foreground labels as appropriate.
 * Call refresh() after a city load or at a low UI refresh rate. */
function bmwMountZones(opts) {
  'use strict';
  var doc=opts.container.ownerDocument,canvas=opts.canvas,root=doc.createElement('details'),id=null,
      tracing=false,pointer=null,trace=[],last=null,disposed=false,bindings=[],preview=[],summary,body,select,
      nm,rate,kind,enabled,message,stats,traceBtn,applyBtn,createBtn,cancelBtn,show,types;
  root.className='bmw-zone-panel';
  function el(tag,txt,parent){var e=doc.createElement(tag);if(txt)e.textContent=txt;if(parent)parent.appendChild(e);return e;}
  function label(txt,input){var l=el('label',txt,body);l.appendChild(input);l.style.display='block';l.style.margin='6px 0';return l;}
  function bind(target,event,fn,capture){target.addEventListener(event,fn,!!capture);bindings.push([target,event,fn,!!capture]);}
  function btn(txt,fn){var b=el('button',txt,body);b.type='button';bind(b,'click',fn);return b;}
  function option(s,v,t){var o=el('option',t,s);o.value=v;return o;}
  function city(){return opts.getCity();}
  function notify(t){message.textContent=t;}
  function redraw(){if(typeof opts.redraw==='function')opts.redraw();}
  function visible(){return root.open && (!opts.isOpen || opts.isOpen()) && root.getClientRects().length>0;}
  function format(n){return Math.round(n*100)/100;}
  function selected(){return id===null?null:city().zoneGet(id);}
  function editFields(z){
    nm.value=z?z.name:'';rate.value=z&&z.taxRate!==null?String(z.taxRate):'';
    kind.value=z?z.planner:'traffic';enabled.checked=!!(z&&z.auto);
    applyBtn.disabled=!z;traceBtn.textContent=z?'境界を描き直す':'地図で区域を描く';
  }
  function updateStats(){
    var s=id===null?null:city().zoneStats(id);
    stats.textContent=s?'面積 '+s.tiles+' / 道路 '+s.roads+' / 住宅 '+s.homes+' / 仕事場 '+s.jobs+
      ' / 保全 '+s.reserved+'\n収入 '+format(s.inc)+' 金 / 支出 '+format(s.exp)+' 金 / 収支 '+format(s.balance)+' 金':'';
  }
  function refresh(resetFields){
    if(disposed)return;
    var zs=city().zoneList(),i,z,cur=id===null?'':String(id),sig=zs.map(function(x){return x.id+':'+x.name;}).join('\u0000');
    if(select._bmwSignature!==sig){while(select.firstChild)select.removeChild(select.firstChild);option(select,'','新しい区域');
      for(i=0;i<zs.length;i++)option(select,String(zs[i].id),zs[i].name);select._bmwSignature=sig;}
    z=selected();if(!z){id=null;cur='';}select.value=cur;
    if(resetFields)editFields(z);updateStats();
  }
  function config(){var n=nm.value.replace(/^\s+|\s+$/g,''),raw=rate.value;
    if(raw!=='' && (!isFinite(Number(raw))||Number(raw)<0||Number(raw)>30)){notify('税率は0〜30%で入力してください。');return null;}
    var o={taxRate:raw===''?null:Number(raw),planner:kind.value,auto:enabled.checked};
    if(n)o.name=n;return o;
  }
  function finish(r){if(!r.ok){notify(r.reason);return false;}id=r.zone.id;refresh(true);notify('区域を保存しました。');redraw();return true;}
  function stopTrace(){
    if(pointer!==null && canvas.releasePointerCapture)try{if(!canvas.hasPointerCapture||canvas.hasPointerCapture(pointer))canvas.releasePointerCapture(pointer);}catch(ignore){}
    tracing=false;pointer=null;trace=[];last=null;preview=[];cancelBtn.hidden=true;traceBtn.disabled=false;redraw();
  }
  function startTrace(){if(!config())return;tracing=true;trace=[];preview=[];last=null;traceBtn.disabled=true;cancelBtn.hidden=false;
    notify('地図上で区域の外周をドラッグ。離すと閉じて確定します。Escで取消。');redraw();}
  function consume(e){e.preventDefault();e.stopImmediatePropagation();}
  function push(e){var t=opts.toTile(e);if(typeof t!=='number'||!isFinite(t)||Math.floor(t)!==t||t<0||t===last)return;
    if(trace.length>=2048){notify('境界が長すぎます。マウスを離して確定してください。');return;}
    trace.push(t);last=t;preview=city().zoneTraceCells(trace);redraw();}
  function down(e){if(!tracing||!visible()||e.button!==0)return;consume(e);pointer=e.pointerId;trace=[];preview=[];last=null;
    if(canvas.setPointerCapture)try{canvas.setPointerCapture(pointer);}catch(ignore){}push(e);}
  function move(e){if(!tracing||pointer!==e.pointerId)return;consume(e);push(e);}
  function up(e){if(!tracing||pointer!==e.pointerId)return;consume(e);push(e);var c=config(),cells=city().zoneTraceCells(trace),r;
    stopTrace();if(!c||!cells.length){notify('区域を確定できませんでした。');return;}
    r=city().zoneSet(id,cells,c);finish(r);}
  function cancel(e){if(tracing&&pointer===e.pointerId){consume(e);stopTrace();notify('区域の描画を取り消しました。');}}
  function key(e){if(tracing&&e.key==='Escape'){e.preventDefault();stopTrace();notify('区域の描画を取り消しました。');}}
  function draw(ctx){
    if(disposed||!visible()||(!show.checked&&!tracing))return;
    var zs=city().zoneList(),colors=['#48a9a6','#e5a84c','#8a83e8','#77b86a','#de7f9c'],i,j,z,r;
    ctx.save();
    if(show.checked){for(i=0;i<zs.length;i++){
      z=zs[i];ctx.fillStyle=colors[(z.id-1)%colors.length];ctx.globalAlpha=z.id===id?0.28:0.13;
      for(j=0;j<z.cells.length;j++){r=opts.tileRect(z.cells[j]);if(r)ctx.fillRect(r.x,r.y,r.w,r.h);}
    }}
    if(tracing){ctx.fillStyle='#fff';ctx.globalAlpha=0.35;for(j=0;j<preview.length;j++){r=opts.tileRect(preview[j]);if(r)ctx.fillRect(r.x,r.y,r.w,r.h);}}
    ctx.restore();
  }
  summary=el('summary','区域',root);body=el('div','',root);
  select=el('select');label('区域 ',select);select.style.maxWidth='100%';
  nm=el('input');nm.type='text';nm.maxLength=40;nm.placeholder='区域名（任意）';label('名前 ',nm);
  rate=el('input');rate.type='number';rate.min='0';rate.max='30';rate.step='any';rate.placeholder='町の税率';rate.style.width='8em';label('税率 % ',rate);
  kind=el('select');types=city().zonePlannerTypes();Object.keys(types).forEach(function(k){option(kind,k,types[k]);});label('計画係 ',kind);
  enabled=el('input');enabled.type='checkbox';label('自動計画を有効にする ',enabled);
  show=el('input');show.type='checkbox';show.checked=true;label('区域を地図に表示 ',show);
  createBtn=btn('新規',function(){if(tracing)stopTrace();id=null;refresh(true);notify('新しい区域を地図で描いてください。');redraw();});
  traceBtn=btn('地図で区域を描く',startTrace);
  applyBtn=btn('設定を保存',function(){var c=config();if(c&&id!==null)finish(city().zoneConfigure(id,c));});
  cancelBtn=btn('取消',function(){stopTrace();notify('区域の描画を取り消しました。');});cancelBtn.hidden=true;
  message=el('p','',body);message.setAttribute('aria-live','polite');message.style.fontSize='0.9em';
  stats=el('p','',body);stats.style.whiteSpace='pre-line';stats.style.fontSize='0.9em';
  el('p','税率が空欄なら町の税率。収支は町の会計の内訳。自動計画の工事代はあなたの金から出て、いつもの工事のきまり（作業員・給料・人手）に従う。',body).style.fontSize='0.85em';
  opts.container.appendChild(root);
  bind(select,'change',function(){if(tracing)stopTrace();id=select.value===''?null:Number(select.value);refresh(true);notify('');redraw();});
  bind(show,'change',redraw);bind(root,'toggle',function(){if(!root.open&&tracing)stopTrace();redraw();});
  bind(canvas,'pointerdown',down,true);bind(canvas,'pointermove',move,true);bind(canvas,'pointerup',up,true);bind(canvas,'pointercancel',cancel,true);
  bind(doc,'keydown',key);refresh(true);
  return {draw:draw,refresh:function(){if(tracing&&!visible())stopTrace();refresh(false);},
    onCityLoad:function(){stopTrace();id=null;refresh(true);},isTracing:function(){return tracing&&visible();},
    dispose:function(){if(disposed)return;stopTrace();disposed=true;bindings.forEach(function(b){b[0].removeEventListener(b[1],b[2],b[3]);});if(root.parentNode)root.parentNode.removeChild(root);}};
}
