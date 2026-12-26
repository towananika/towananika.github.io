(function(){
'use strict';
var cities={seoul:[37.5665,126.978,'ソウル','Asia/Seoul'],busan:[35.1796,129.0756,'釜山','Asia/Seoul'],tokyo:[35.6762,139.6503,'東京','Asia/Tokyo'],osaka:[34.6937,135.5023,'大阪','Asia/Tokyo']};
function ok(n){return typeof n==='number'&&Number.isFinite(n)}
function deg(n){return ok(n)?Math.round(n)+'℃':'—'}
var NAMES={0:'晴れ',1:'晴れ',2:'晴れ時々くもり',3:'くもり',45:'霧',48:'霧',51:'霧雨',53:'霧雨',55:'霧雨',56:'冷たい霧雨',57:'冷たい霧雨',61:'小雨',63:'雨',65:'大雨',66:'冷たい雨',67:'冷たい雨',71:'小雪',73:'雪',75:'大雪',77:'小雪',80:'にわか雨',81:'にわか雨',82:'強いにわか雨',85:'にわか雪',86:'強いにわか雪',95:'雷雨',96:'雷雨',99:'雷雨'};
function label(code){return ok(code)&&NAMES[code]?NAMES[code]:'未確認'}
function cat(code){if(!ok(code)||!NAMES[code])return '未確認';if(code<=1)return '晴れ';if(code===2)return '晴れ時々くもり';if(code===3)return 'くもり';if(code<50)return '霧';if(code>=95)return '雷雨';if((code>=71&&code<=77)||code===85||code===86)return '雪';return '雨'}
function icon(code){if(!ok(code))return '—';var l=cat(code);return l==='晴れ'?'☀':l==='晴れ時々くもり'?'☀︎':l==='雨'?'☂':l==='雪'?'❄':l==='雷雨'?'⚡':l==='霧'?'≋':'☁'}
function nowIn(tz){try{return new Date().toLocaleString('sv-SE',{timeZone:tz}).replace(' ','T').slice(0,16)}catch(e){return ''}}
function dayDiff(a,b){return Math.round((Date.parse(a.slice(0,10)+'T00:00Z')-Date.parse(b.slice(0,10)+'T00:00Z'))/864e5)}
function windLabel(speed){return !ok(speed)||speed<0?'未確認':speed<2?'穏やか':speed<5?'風を感じる':speed<10?'強めの風':speed<15?'歩きにくい強さ':'転倒に注意する強さ';}
function periodIcon(code,period){var span=el('span','wx-period wx-code-'+cat(code));span.setAttribute('aria-label',period+' '+label(code));span.title=period+' '+label(code);var symbol=el('span','wx-period-symbol',icon(code));symbol.setAttribute('aria-hidden','true');span.append(symbol);return span;}
function advice(c,p){var f=c.apparent_temperature,w=c.wind_speed_10m,r=c.precipitation,code=c.weather_code;
if(cat(code)==='雷雨'||cat(code)==='雪'||(ok(w)&&w>=10)||(ok(r)&&r>=4))return ['今日は屋内運動が安心','雷・雪・強風・強い雨の可能性。外出前に警報と路面を確認。'];
if(ok(f)&&Math.round(f)<=-10)return ['外の移動は短く','散歩は家の中か、屋内の通路で。出るなら肌を出さない。'];
if((ok(f)&&f<=5)||(ok(w)&&w>=7)||(ok(p)&&p>=65))return ['短時間か屋内がおすすめ','寒さ・風・雨の可能性が高め。屋内15分や短い散歩を。'];
if((ok(f)&&f<=12)||(ok(w)&&w>=4)||(ok(p)&&p>=35))return ['防寒して短めの散歩','上着と雨具を確認。10〜20分から始めて、寒ければ戻ろう。'];
if(ok(f)&&f>=29)return ['暑さに注意','涼しい時間に短く歩き、水分補給を。'];
return ['散歩しやすそう','20〜30分の散歩を検討。体調と実際の空模様を優先。'];
}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function tile(name,value,detail){var t=el('div','wx-tile');t.append(el('span','wx-label',name),el('strong','wx-value',value));if(detail)t.append(el('small','',detail));return t}
// 段階・体感の計算は outdoor.js（window.HibikiOutdoor）。本人用の体感：「どう感じた？」の記録で式をずらす。
// 記録は端末の hibiki-weather-feel-v1 と、暗号の private/weather-feel.json（公開の場所に中身を書かない）
var R=window.HibikiOutdoor,FEEL=R.FEEL,felt=R.felt;
var FEEL_KEY='hibiki-weather-feel-v1',sealed=[];
function localFeels(){try{var x=JSON.parse(localStorage.getItem(FEEL_KEY));return x&&Array.isArray(x.records)?x.records:[]}catch(e){return []}}
function saveFeels(list){try{localStorage.setItem(FEEL_KEY,JSON.stringify({v:1,records:list.slice(-60)}));return true}catch(e){return false}}
function feelShift(){return R.shift(sealed.concat(localFeels()))}
function signed(n){var v=Math.round(n);return v>0?'+'+v:String(v)}
function feelBox(n,h,city,redraw){
var today=n.time.slice(0,10),box=el('div','wx-feel'),head=el('div','wx-feel-head'),sel=el('select');sel.setAttribute('aria-label','いつの感じ方か');
var o=el('option','','いま');o.value='';sel.append(o);
(h.time||[]).forEach(function(t,i){if(t.slice(0,10)===today&&t<n.time.slice(0,13)+':00'&&Number(t.slice(11,13))>=6){var x=el('option','',Number(t.slice(11,13))+'時ごろ');x.value=String(i);sel.append(x)}});
head.append(el('h3','','外に出て、どう感じた？'),sel);box.append(head);
var row=el('div','wx-feel-row'),msg=el('p','wx-feel-msg');msg.setAttribute('role','status');
var last=localFeels().filter(function(x){return x.at.slice(0,10)===today&&x.city===city}).pop();
FEEL.forEach(function(k){var b=el('button',last&&last.feel===k.id?'on':'',k.name);b.type='button';b.addEventListener('click',function(){
var i=sel.value===''?-1:Number(sel.value),t=i<0?n.temperature_2m:h.temperature_2m[i];if(!ok(t))return;
var at=i<0?n.time.slice(0,13)+':00':h.time[i];
var list=localFeels().filter(function(x){return !(x.at===at&&x.city===city)});list.push({at:at,city:city,feel:k.id,t:t,app:i<0?n.apparent_temperature:h.apparent_temperature[i],w:i<0?n.wind_speed_10m:h.wind_speed_10m[i],hum:i<0?n.relative_humidity_2m:(h.relative_humidity_2m||[])[i]});
if(saveFeels(list))redraw();else msg.textContent='この端末に記録できませんでした。'});row.append(b)});
box.append(row,msg);var sh=feelShift();
msg.textContent=sh.n?'あなたの記録 '+sh.n+'件：'+(sh.by<-.5?'式より '+signed(sh.by)+'℃ で計算':'式のまま計算')+(sh.n<5?'（まだ少ないので目安）':''):'押すと、体感温度があなたの感じ方に近づきます';
if(last){var undo=el('button','wx-feel-undo','取り消す');undo.type='button';undo.addEventListener('click',function(){saveFeels(localFeels().filter(function(x){return !(x.at===last.at&&x.city===last.city)}));redraw()});msg.append(' ',undo)}
return box}
// いま外に出ると：段階・主な理由・ひとこと・時間の目安・スクーター
function dots(level){var d=el('span','wx-dots');d.setAttribute('aria-hidden','true');for(var i=0;i<5;i++)d.append(el('i',i<=level?'on':''));return d}
function nowCard(n,h,start,shift){
var x=R.hour(h,start,shift),L=R.LEVELS[x.level],box=el('div','wx-now wx-lv'+x.level),top=el('div','wx-now-top');
top.append(el('span','wx-now-label','いま外に出ると'),el('strong','',L.name),dots(x.level));box.append(top);
box.append(el('p','wx-now-why',x.why.length?'理由：'+x.why.slice(0,2).join('・'):'体への負担は小さめです'));
var row=el('div','wx-now-row');function cell(a,b,c){var d=el('div');d.append(el('span','',a),el('b','',b),el('small','',c));row.append(d)}
cell(shift.by<-.5?'あなたの体感':'体感',deg(x.f),(shift.by<-.5?'式 '+deg(h.apparent_temperature[start])+' ':'')+'気温 '+deg(n.temperature_2m));
cell('風',ok(n.wind_speed_10m)?Math.round(n.wind_speed_10m)+'m':'—',windLabel(n.wind_speed_10m));
var pm=(h.pm2_5||[])[start];cell('PM2.5',ok(pm)?String(Math.round(pm)):'—',!ok(pm)?'未確認':pm<16?'よい':pm<36?'ふつう':pm<76?'悪い':'とても悪い');box.append(row);
box.append(el('p','','外にいる時間：'+L.stay));
if(x.why.length){var tips=el('ul','wx-now-tips');x.why.slice(0,2).forEach(function(k){tips.append(el('li','',R.TIPS[k]))});box.append(tips)}
if(x.at['寒さ']>=2){
box.append(el('p','wx-now-care','ひどい日だけさければ大丈夫。楽な日をえらぶのも、自分をだいじにすること。'));
var aid=el('details','wx-now-aid');aid.append(el('summary','','痛い・しびれる・白くなった時'));var list=el('ol');
['すぐ屋内に入る','ぬれた物・きつい靴や手袋をはずす','ひじを入れて平気なくらいのお湯であたためる','こすらない、もまない','白い・感覚がもどらない時は、すぐ病院へ'].forEach(function(t){list.append(el('li','',t))});aid.append(list);
var src=el('p','wx-now-src','出典：'),a=el('a','','韓国 疾病管理庁');a.href='https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=2047';a.target='_blank';a.rel='noopener';src.append(a);aid.append(src);box.append(aid)}
var no=R.scooter(h,start),rf=R.ride(n.temperature_2m,n.wind_speed_10m,n.apparent_temperature);
box.append(el('p','wx-now-ride','スクーター：'+(no.length?'やめる（'+no.slice(0,3).join('・')+'）':'乗れる')+(n.temperature_2m<=10?'。時速'+R.KMH+'kmだと体感 '+deg(rf):'')));
return box}
// 1週間：1日ずつの段階とましな時間。先の日ほど不確かなので、4日目からは「見通し」として分ける
function weekCard(d,h,day,nowTime,shift){
var days=[];(d.daily.time||[]).slice(day,day+7).forEach(function(date,k){var x=R.day(h,date,shift,nowTime);if(x){x.k=k;days.push(x)}});if(!days.length)return null;
var pick=days.slice().sort(function(a,b){return a.level-b.level||a.best.level-b.best.level||Math.abs(a.best.f-20)-Math.abs(b.best.f-20)})[0];
function name(x){return x.k===0?'今日':x.k===1?'明日':['日','月','火','水','木','金','土'][new Date(x.date+'T12:00:00').getDay()]+'曜'}
var box=el('div','wx-out');box.append(el('h3','','1週間、外に出やすい日は？'),el('p','wx-out-pick',(pick.level>=3?'まだましなのは ':'いちばん楽なのは ')+name(pick)+' '+pick.best.hr+'時ごろ'));
var list=el('ol','wx-out-list');days.forEach(function(x){
if(x.k>=3&&!list.querySelector('.wx-out-far'))list.append(el('li','wx-out-far','ここから先は見通し（変わりやすい）'));
var li=el('li','wx-lv'+x.level+(x===pick?' wx-out-best':'')+(x.k>=3?' wx-out-later':'')),text=el('div');
text.append(el('strong','',x.name+(x.why.length?'：'+x.why.slice(0,2).join('・'):'')),el('small','',x.better?'ましな時間 '+x.better:'楽なのは '+x.best.hr+'時ごろ'));
if(x.scooter.kind!=='go')text.append(el('small','wx-out-ride','スクーター：'+(x.scooter.kind==='stop'?'やめる':'時間をえらぶ')+'（'+x.scooter.why.slice(0,2).join('・')+'）'));
var side=el('span','wx-out-side');side.append(el('span','',deg(x.best.f)),dots(x.level));li.append(el('span','wx-out-name',name(x)),text,side);list.append(li)});
box.append(list,el('p','wx-out-key','8〜20時で見た段階。右の数字は、楽な時間の体感。'));
var about=el('details','wx-out-about');about.append(el('summary','','段階の決め方'),el('p','','寒さ・暑さ・風は韓国の気象庁の特報の基準、空気は韓国の PM2.5・PM10 の等級、体感の寒さはカナダ政府の段階をもとにしています。間の線と「外にいる時間」はこのサイトの目安です。あなたの感じ方は、厳しいほうにだけ動かします。医療の判断ではありません。体調が悪い時は、段階が低くても無理をしないでください。'));
[['気象庁の基準','https://www.weather.go.kr/w/forecast/guide/standard.do'],['カナダ政府の体感温度','https://www.canada.ca/en/services/environment/weather/severeweather/wind-chill-index.html']].forEach(function(x){var a=el('a','',x[0]);a.href=x[1];a.target='_blank';a.rel='noopener';about.append(a,' ')});
box.append(about);return box}
function weekChart(days){
var chart=el('div','wx-week-chart');chart.setAttribute('role','img');chart.setAttribute('aria-label','7日間の気温と雨量。左の縦軸は気温です。');chart.append(el('p','wx-week-chart-key','● 最高・最低気温　▮ 雨量（mm）'));
var valid=days.filter(function(day){return ok(day.low)&&ok(day.high)});if(!valid.length)return chart;
var min=Math.floor(Math.min.apply(null,valid.map(function(day){return day.low}))/5)*5-5,max=Math.ceil(Math.max.apply(null,valid.map(function(day){return day.high}))/5)*5+5,span=Math.max(5,max-min),rainMax=Math.max.apply(null,days.map(function(day){return ok(day.rain)?day.rain:0}).concat([1]));
var w=680,h=252,left=42,right=14,top=18,tempBottom=162,rainTop=188,bottom=28,usable=w-left-right,step=usable/Math.max(1,days.length-1),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('aria-hidden','true');
function node(tag,attrs,text){var n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.keys(attrs||{}).forEach(function(key){n.setAttribute(key,attrs[key])});if(text!==undefined)n.textContent=text;svg.append(n);return n}function y(value){return tempBottom-(value-min)/span*(tempBottom-top)}
for(var g=0;g<=4;g++){var value=min+span*g/4,gy=y(value);node('line',{x1:left,y1:gy,x2:w-right,y2:gy,stroke:'var(--border)','stroke-width':1});node('text',{x:left-7,y:gy+4,'text-anchor':'end',fill:'var(--muted)','font-size':11},Math.round(value)+'°')}
days.forEach(function(day,index){var x=left+index*step,barHeight=(ok(day.rain)?day.rain:0)/rainMax*35;if(ok(day.low)&&ok(day.high)){node('line',{x1:x,y1:y(day.high),x2:x,y2:y(day.low),stroke:'var(--sage)','stroke-width':4,'stroke-linecap':'round'});node('circle',{cx:x,cy:y(day.high),r:4,fill:'var(--sage)'});node('circle',{cx:x,cy:y(day.low),r:4,fill:'var(--surface)',stroke:'var(--sage)','stroke-width':2});node('text',{x:x,y:Math.max(12,y(day.high)-8),'text-anchor':'middle',fill:'var(--text)','font-size':11},Math.round(day.high)+'°')}if(ok(day.rain)&&day.rain>0){node('rect',{x:x-9,y:rainTop+35-barHeight,width:18,height:barHeight,rx:3,fill:'var(--wx-rain)',opacity:.78});node('text',{x:x,y:rainTop+51,'text-anchor':'middle',fill:'var(--wx-rain)','font-size':10},day.rain.toFixed(day.rain%1?1:0)+'mm')}node('text',{x:x,y:h-bottom,'text-anchor':'middle',fill:'var(--muted)','font-size':11},day.label)});
node('line',{x1:left,y1:rainTop+36,x2:w-right,y2:rainTop+36,stroke:'var(--border)','stroke-width':1});node('text',{x:left,y:rainTop-4,fill:'var(--muted)','font-size':11},'雨量');chart.append(svg);return chart;
}
var redraws=[];
document.querySelectorAll('[data-weather]').forEach(function(root){
var top=el('div','weather-top'),title=el('strong','','外出前の天気'),sel=el('select');sel.setAttribute('aria-label','予報の地域');
Object.keys(cities).forEach(function(k){var o=el('option','',cities[k][2]);o.value=k;sel.append(o)});
try{var saved=localStorage.getItem('hibiki-weather-city-v1');sel.value=cities[saved]?saved:'seoul'}catch(e){sel.value='seoul'}
top.append(title,sel);var content=el('div','weather-content');content.setAttribute('aria-live','polite');var bottom=el('div','weather-bottom'),source=el('p','weather-source','Open-Meteo · 地域の代表地点'),refresh=el('button','','更新');refresh.type='button';bottom.append(source,refresh);root.append(top,content,bottom);
var compact=root.classList.contains('weather-compact'),toggle;
if(compact){toggle=el('button','wx-toggle','週間予報を見る');toggle.type='button';toggle.setAttribute('aria-expanded','false');root.append(toggle);
function expand(){var open=root.classList.toggle('wx-expanded');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'閉じる':'週間予報を見る';}
toggle.addEventListener('click',expand);root.addEventListener('click',function(event){if(!root.classList.contains('wx-expanded')&&!event.target.closest('button,select,a,input,summary,details'))expand();});}
var counter=0,ctrl,loadedAt=0,loadedDay='',lastData=null;
redraws.push(function(){if(lastData)render(lastData)});
function load(){
var id=++counter,c=cities[sel.value];lastData=null;if(ctrl)ctrl.abort();ctrl=new AbortController();var own=ctrl;var timeout=setTimeout(function(){own.abort()},12000);refresh.disabled=true;root.classList.remove('wx-error');content.textContent='最新の予報を読み込んでいます…';
try{localStorage.setItem('hibiki-weather-city-v1',sel.value)}catch(e){}
var url='https://api.open-meteo.com/v1/forecast?latitude='+c[0]+'&longitude='+c[1]+'&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m,apparent_temperature,weather_code,precipitation,snowfall,snow_depth,wind_gusts_10m,visibility&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset,precipitation_probability_max,precipitation_sum,wind_speed_10m_max&wind_speed_unit=ms&timezone='+encodeURIComponent(c[3])+'&past_days=1&forecast_days=7';
function json(u){return fetch(u,{signal:own.signal,cache:'no-store'}).then(function(r){if(!r.ok)throw Error('network');return r.json()})}
// Open-Meteo が取れない時（1日の上限など）は MET Norway の予報に切りかえる
json(url+'&_='+Date.now()).catch(function(e){if(own.signal.aborted)throw e;return json('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat='+c[0].toFixed(2)+'&lon='+c[1].toFixed(2)).then(R.fromMet)}).then(function(d){
if(id!==counter)return;render(d);lastData=d;loadedAt=Date.now();
json('https://air-quality-api.open-meteo.com/v1/air-quality?latitude='+c[0]+'&longitude='+c[1]+'&hourly=pm2_5,pm10&timezone='+encodeURIComponent(c[3])+'&past_days=1&forecast_days=5').then(function(a){if(id!==counter||!a.hourly)return;['pm2_5','pm10'].forEach(function(k){d.hourly[k]=d.hourly.time.map(function(t){return a.hourly[k][a.hourly.time.indexOf(t)]})});render(d)}).catch(function(){});
}).catch(function(err){if(id!==counter)return;loadedAt=0;root.classList.add('wx-error');content.textContent=err&&err.message==='stale'?'届いた予報の日付が今日とずれています。少し待って「更新」を押してください。':'予報を取得できません。通信状態を確認して「更新」を押してください。'}).finally(function(){clearTimeout(timeout);if(id===counter)refresh.disabled=false});
}
function render(d){
var c=cities[sel.value];if(!d.current||!d.hourly||!d.daily||!d.current.time)throw Error('missing');
var n=d.current,h=d.hourly,local=nowIn(c[3]),lag=local?dayDiff(local,n.time):0;
if(Math.abs(lag)>=1)throw Error('stale');
var day=(d.daily.time||[]).indexOf(n.time.slice(0,10));if(day<0)throw Error('stale');
loadedDay=n.time.slice(0,10);
var nowIndex=(h.time||[]).findIndex(function(t){return t.slice(0,13)===n.time.slice(0,13)});if(nowIndex<0)nowIndex=0;
var next=h.precipitation_probability.slice(nowIndex,nowIndex+6).filter(ok),rain=next.length?Math.max.apply(null,next):null;
var shift=feelShift(),a=advice(n,rain);content.replaceChildren();
var hero=el('div','wx-hero');var main=el('div','wx-main');main.append(el('span','wx-symbol',icon(n.weather_code)),el('b','wx-temp',deg(n.temperature_2m)));var desc=el('div','wx-desc');desc.append(el('strong','',label(n.weather_code)),el('span','', '体感 '+deg(n.apparent_temperature)),el('span','wx-desc-range',deg(d.daily.temperature_2m_min[day])+' / '+deg(d.daily.temperature_2m_max[day])+(rain===null?'':' · この先の雨 '+rain+'%')));hero.append(main,desc);content.append(hero);
var grid=el('div','wx-grid');
grid.append(tile('現在の風',windLabel(n.wind_speed_10m),(ok(n.wind_speed_10m)?n.wind_speed_10m.toFixed(1)+' m/s':'—')+(ok(n.wind_gusts_10m)?' · 突風 '+n.wind_gusts_10m.toFixed(1)+' m/s':'')),
tile('雨の可能性',rain===null?'—':rain+'%','これから6時間の最大値'),
tile('今日の気温',deg(d.daily.temperature_2m_min[day])+'〜'+deg(d.daily.temperature_2m_max[day]),'最低〜最高'),
tile('湿度',ok(n.relative_humidity_2m)?Math.round(n.relative_humidity_2m)+'%':'—','現在'));
content.append(grid);
var verdict=el('div','wx-verdict');verdict.append(el('strong','',a[0]),el('p','',a[1]));content.append(verdict);
var forecast=el('div','wx-hours');forecast.append(el('h3','','今日〜明日の気温の変化'));var strip=el('div','wx-hour-list');

var lastTomorrow=n.time.slice(0,10), tomorrowDate=(d.daily.time||[])[day+1],end=nowIndex;
while(end<h.time.length&&(h.time[end].slice(0,10)===lastTomorrow||h.time[end].slice(0,10)===tomorrowDate))end++;
var hourlyPoints=[];
for(var i=nowIndex;i<end;i++){if(ok(h.temperature_2m[i]))hourlyPoints.push({i:i,t:h.temperature_2m[i]})}
if(hourlyPoints.length>1){
var min=Math.min.apply(null,hourlyPoints.map(function(p){return p.t}))-1,max=Math.max.apply(null,hourlyPoints.map(function(p){return p.t}))+1;
var w=660,ht=175,pad=25,span=Math.max(1,max-min),points=hourlyPoints.map(function(p,j){return [pad+j*(w-2*pad)/(hourlyPoints.length-1),ht-pad-(p.t-min)/span*(ht-2*pad)]});
var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+w+' '+ht);svg.setAttribute('role','img');svg.setAttribute('aria-label','今日から明日の気温推移を示す折れ線グラフ');svg.classList.add('wx-line');
function path(d,stroke,width){var x=document.createElementNS('http://www.w3.org/2000/svg','path');x.setAttribute('d',d);x.setAttribute('fill','none');x.setAttribute('stroke',stroke);x.setAttribute('stroke-width',width);x.setAttribute('stroke-linecap','round');x.setAttribute('stroke-linejoin','round');svg.append(x)}
for(var g=0;g<3;g++){var gy=pad+g*(ht-2*pad)/2;path('M'+pad+' '+gy+'H'+(w-pad),'var(--border)','1')}
path(points.map(function(pt,j){return(j?'L':'M')+pt[0].toFixed(1)+' '+pt[1].toFixed(1)}).join(' '),'var(--sage)','4');
hourlyPoints.forEach(function(p,j){if(j%4!==0&&j!==hourlyPoints.length-1)return;var pt=points[j],circle=document.createElementNS('http://www.w3.org/2000/svg','circle');circle.setAttribute('cx',pt[0]);circle.setAttribute('cy',pt[1]);circle.setAttribute('r','4');circle.setAttribute('fill','var(--sage)');svg.append(circle);var txt=document.createElementNS('http://www.w3.org/2000/svg','text');txt.setAttribute('x',pt[0]);txt.setAttribute('y',Math.max(14,pt[1]-10));txt.setAttribute('text-anchor','middle');txt.setAttribute('fill','var(--text)');txt.setAttribute('font-size','13');txt.textContent=Math.round(p.t)+'°';svg.append(txt)});
forecast.append(svg);
var change=0,rapid=0;
for(var j=1;j<hourlyPoints.length;j++){var delta=hourlyPoints[j].t-hourlyPoints[j-1].t;change+=delta;if(Math.abs(delta)>Math.abs(rapid))rapid=delta}
var changeText=Math.abs(rapid)>=3?'1時間で最大 '+Math.abs(rapid).toFixed(1)+'℃ '+(rapid>0?'上昇':'下降')+'する時間があります。':Math.abs(rapid)>=1.5?'やや大きな気温変化があります。':'気温の変化は比較的ゆるやかです。';
forecast.append(el('p','wx-trend',changeText+' 今日から明日にかけて '+(change>=0?'+':'')+change.toFixed(1)+'℃ の変化。'));
}
for(var i=nowIndex;i<end;i++){var item=el('div','wx-hour');var dateLabel=h.time[i].slice(0,10)===lastTomorrow?'今日':'明日';item.append(el('small','',dateLabel+' '+h.time[i].slice(11,16)),el('b','',deg(h.temperature_2m[i])),el('small','',ok(h.precipitation_probability[i])?'雨 '+h.precipitation_probability[i]+'%':'雨 —'),el('small','',ok(h.wind_speed_10m[i])?'風 '+h.wind_speed_10m[i].toFixed(1):'風 —'));strip.append(item)}
forecast.append(strip);content.append(forecast);
var weekly=el('div','wx-week');weekly.append(el('h3','','7日間の気温と雨量'));var chartDays=(d.daily.time||[]).slice(day,day+7).map(function(date){var i=d.daily.time.indexOf(date);return {label:date===n.time.slice(0,10)?'今日':date.slice(5).replace('-','/'),low:d.daily.temperature_2m_min[i],high:d.daily.temperature_2m_max[i],rain:(d.daily.precipitation_sum||[])[i]};});weekly.append(weekChart(chartDays));var weekHead=el('div','wx-week-head');['日付','午前','午後','雨','最低 / 最高'].forEach(function(value){weekHead.append(el('span','',value));});weekly.append(weekHead);
var hourIndices={};(h.time||[]).forEach(function(time,index){hourIndices[time]=index;});
(d.daily.time||[]).slice(day,day+7).forEach(function(date){var i=d.daily.time.indexOf(date);
var row=el('div','wx-day'),weekday=['日','月','火','水','木','金','土'][new Date(date+'T12:00:00').getDay()];
var am=hourIndices[date+'T09:00'],pm=hourIndices[date+'T15:00'];
row.append(el('span','wx-day-date',date===n.time.slice(0,10)?'今日 ('+weekday+')':date.slice(5).replace('-','/')+' ('+weekday+')'),periodIcon(am===undefined?null:(h.weather_code||[])[am],'午前9時'),periodIcon(pm===undefined?null:(h.weather_code||[])[pm],'午後3時'));
var rainMax=(d.daily.precipitation_probability_max||[])[i],windMax=(d.daily.wind_speed_10m_max||[])[i];row.append(el('span','wx-day-rain'+(ok(rainMax)&&rainMax>=50?' wx-wet':''),ok(rainMax)?rainMax+'%':'—'));
var range=el('span','wx-day-range');range.append(el('span','wx-low',deg(d.daily.temperature_2m_min[i])),document.createTextNode(' / '),el('span','wx-high',deg(d.daily.temperature_2m_max[i])));row.append(range);
if(weekday==='土'||weekday==='日'){row.classList.add('wx-weekend');row.setAttribute('aria-label',date+' 週末');}
if(ok(windMax)&&windMax>=5)row.append(el('small','wx-day-extra','風 '+windLabel(windMax)+'（最大 '+windMax.toFixed(1)+' m/s）'));weekly.append(row)
});content.append(weekly);
var times=el('p','weather-detail','日の入り '+(d.daily.sunset[day]||'').slice(11,16)+' · 予報時刻 '+n.time.replace('T',' ')+' · '+c[2]);content.append(times);
weekly.append(el('p','wx-period-note','午前は9時、午後は15時の予報。雨はその日の最大の確率。風は強い日だけ表示。'));
var today=el('details','wx-today-details');today.append(el('summary','','今日・明日の詳細'),hero,grid,verdict,forecast,times);
var guide=el('details','wx-wind-guide');guide.append(el('summary','','風の強さの目安'));
guide.append(el('p','','2m/s未満：穏やか。2〜5m/s未満：風を感じる。5〜10m/s未満：強めの風。10m/s以上：歩きにくくなることがある。15m/s以上：転倒に注意。低風速の区分は日常表示用の目安です。寒さは気温・服装・体調でも変わります。'));
var windSource=el('a','','気象庁：風の強さと吹き方');windSource.href='https://www.jma.go.jp/jma/kishou/know/yougo_hp/kazehyo.html';windSource.target='_blank';windSource.rel='noopener';guide.append(windSource);today.append(guide);
var nowBox=nowCard(n,h,nowIndex,shift),out=weekCard(d,h,day,n.time,shift);content.replaceChildren(weekly,today);if(ok(n.apparent_temperature)&&n.apparent_temperature<=15)content.prepend(feelBox(n,h,sel.value,function(){render(d)}));if(out)content.prepend(out);content.prepend(nowBox);
if(compact){var preview=el('div','wx-preview');preview.append(hero.cloneNode(true),verdict.cloneNode(true));content.prepend(preview);}
source.textContent=(d.source||'Open-Meteo')+' · '+c[2]+'付近 · '+n.time.slice(5,10).replace('-','/')+' '+n.time.slice(11,16)+' 時点の予報';
}
sel.addEventListener('change',load);refresh.addEventListener('click',load);load();
// 開いたままの画面でも古い予報を残さない：30分たつか日付が変わったら読み直す
function stale(){var c=cities[sel.value];return !loadedAt||Date.now()-loadedAt>18e5||nowIn(c[3]).slice(0,10)!==loadedDay}
function check(){if(document.visibilityState==='visible'&&!refresh.disabled&&stale())load()}
document.addEventListener('visibilitychange',check);window.addEventListener('pageshow',check);window.addEventListener('focus',check);setInterval(check,6e5);
});
try{var opened=window.HibikiSync&&HibikiSync.open&&HibikiSync.open('weather-feel');if(opened&&opened.then)opened.then(function(x){if(x&&Array.isArray(x.records)){sealed=x.records;redraws.forEach(function(f){f()})}}).catch(function(){})}catch(e){}
})();
