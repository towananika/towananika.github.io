// 外に出ると体にどれくらい悪いか（5段階）の計算。ページ（weather.js）と、前の日の知らせ（tools/outdoor-check.mjs）が同じものを使う
// 段階の線のもと：韓国 気象庁の特報の基準（寒波 -12/-15℃・猛暑 33/35/38℃・強風 14/21m/s）、環境省の PM の等級（PM2.5 36/76・PM10 81/151）と警報（150/300）、
// カナダ政府の体感温度の段階（0/-10/-28）。間をうめる線（31℃・風9m/s・雨・凍結・雪・もや・霧）と「外にいる時間」はこのサイトの目安
(function(root,make){if(typeof module==='object'&&module.exports)module.exports=make();else root.HibikiOutdoor=make()})(typeof self!=='undefined'?self:this,function(){
'use strict';
var KMH=40; // 走る速さの想定（時速）
function ok(n){return typeof n==='number'&&Number.isFinite(n)}
// 走る風を入れた体感：カナダの Wind Chill の式（気温10℃以下）。10℃より上は、ふつうの体感をそのまま
function chill(t,kmh){if(kmh<5)return t;var v=Math.pow(kmh,.16);return Math.min(t,13.12+.6215*t-11.37*v+.3965*t*v)}
function ride(t,wind,app){if(!ok(t))return null;if(t>10)return ok(app)?app:t;return chill(t,Math.sqrt(KMH*KMH+Math.pow((ok(wind)?wind:0)*3.6,2)))}
// 本人の感じ方（立っている時の体感）。lo〜hi＝その感じ方にあたる体感。式がその外なら足りない分をずれとして平均（新しい20件、-10℃まで）。厳しいほうにだけ動かす
var FEEL=[{id:'ok',name:'平気',lo:6,hi:99},{id:'cool',name:'ひんやり',lo:1,hi:5},{id:'cold',name:'寒い',lo:-9,hi:0},{id:'pain',name:'痛い',lo:-19,hi:-10},{id:'worst',name:'死ぬほど寒い',lo:-99,hi:-20}];
function shift(records){
var list=(records||[]).filter(function(x){return x&&ok(x.t)&&FEEL.some(function(k){return k.id===x.feel})}).sort(function(a,b){return String(a.at)<String(b.at)?-1:1}).slice(-20);
if(!list.length)return {n:0,by:0};
var sum=list.reduce(function(s,x){var k=FEEL.filter(function(y){return y.id===x.feel})[0],f=ok(x.app)?x.app:chill(x.t,(x.w||0)*3.6);return s+(f<k.lo?k.lo-f:f>k.hi?k.hi-f:0)},0);
return {n:list.length,by:Math.max(-10,Math.min(0,sum/list.length))}}
// ずれは体感5℃以下で全部、15℃で0
function felt(f,s){return ok(f)?f+s.by*(f<=5?1:f>=15?0:(15-f)/10):f}
function snowy(c){return (c>=71&&c<=77)||c===85||c===86}
function rainy(c){return (c>=51&&c<=67)||(c>=80&&c<=82)||c>=95}
var LEVELS=[{name:'ふつう',stay:'時間は気にしなくてよい'},{name:'少し注意',stay:'1時間ごとに屋内で休む'},{name:'注意',stay:'30分くらいまで'},{name:'かなり悪い',stay:'15分くらいまで'},{name:'出ないほうがいい',stay:'外に出ない'}];
var TIPS={'寒さ':'耳・首・手をかくして、薄い服を重ねる','暑さ':'水を飲んで、日かげを歩く','空気の汚れ':'KF94などのマスク。帰ったら手と顔を洗う','強い風':'看板や木の近くを歩かない','道の凍結':'すべらない靴で、手をポケットから出す','雪':'すべらない靴と、ぬれない上着','雨':'体をぬらさない。ぬれたらすぐ着がえる','雷':'屋内に入る。木の下に立たない','霧':'明るい色の服。車に気をつける'};
function step(v,lines){if(!ok(v))return 0;for(var i=lines.length-1;i>=0;i--)if(v>=lines[i][0])return lines[i][1];return 0}
function wetIce(h,i){var t=h.temperature_2m[i];if(!ok(t)||t>2)return false;if(h.snow_depth&&h.snow_depth[i]>=.01)return true;for(var j=Math.max(0,i-12);j<=i;j++)if((h.precipitation&&h.precipitation[j]>=.1)||snowy(h.weather_code&&h.weather_code[j]))return true;return false}
// その時間の段階と、理由（悪い順）
function hour(h,i,s){
var at=function(k){return h[k]?h[k][i]:undefined},t=at('temperature_2m'),a=at('apparent_temperature'),c=at('weather_code'),p=at('precipitation'),f=felt(a,s),x={};
var r=ok(f)?Math.round(f):null,b=ok(a)?Math.round(a):null;
x['寒さ']=Math.max(r===null?0:step(-r,[[0,1],[10,2],[20,3],[28,3]]),b===null?0:step(-b,[[28,4]]),step(ok(t)?-t:null,[[12,2],[15,3]]));
x['暑さ']=Math.max(step(b,[[31,1],[33,2],[35,3],[38,4]]),step(t,[[39,4]]));
x['空気の汚れ']=Math.max(step(at('pm2_5'),[[36,2],[76,3],[150,4]]),step(at('pm10'),[[81,2],[151,3],[300,4]]));
x['強い風']=Math.max(step(at('wind_speed_10m'),[[9,1],[14,3],[21,4]]),step(at('wind_gusts_10m'),[[20,3],[26,4]]));
x['道の凍結']=wetIce(h,i)?2:0;
x['雷']=c>=95?3:0;
x['雪']=c===75||c===86?3:snowy(c)?2:0;
x['雨']=snowy(c)?0:Math.max(rainy(c)&&c<95?1:0,step(p,[[3,2],[20,3],[30,4]]));
x['霧']=(c>=45&&c<=48)||at('visibility')<1000?1:0;
var why=Object.keys(x).filter(function(k){return x[k]>0}).sort(function(m,n){return x[n]-x[m]});
return {level:why.length?x[why[0]]:0,why:why,at:x,f:f}}
// スクーターに乗らないほうがいい理由（空なら乗れる）
function scooter(h,i){
var at=function(k){return h[k]?h[k][i]:undefined},c=at('weather_code'),f=ride(at('temperature_2m'),at('wind_speed_10m'),at('apparent_temperature')),out=[];
if(c>=95)out.push('雷');if(snowy(c)||at('snowfall')>0)out.push('雪');else if(rainy(c)||at('precipitation')>=.1||at('precipitation_probability')>=60)out.push('雨');
if(wetIce(h,i))out.push('道の凍結');if(ok(f)&&Math.round(f)<=-15)out.push('寒さ');if(at('wind_speed_10m')>=8||at('wind_gusts_10m')>=14)out.push('強い風');
if((c>=45&&c<=48)||at('visibility')<1000)out.push('霧');if(at('pm2_5')>=76||at('pm10')>=151)out.push('空気の汚れ');return out}
// 1日（8〜20時、from より後）。段階は「3時間以上つづく、いちばん悪い段階」（1〜2時間だけの悪さでは決めない）
function day(h,date,s,from){
var list=[];(h.time||[]).forEach(function(t,i){if(t.slice(0,10)!==date||(from&&t.slice(0,13)<from.slice(0,13)))return;var hr=Number(t.slice(11,13));if(hr<8||hr>20||!ok(h.temperature_2m[i]))return;var x=hour(h,i,s);x.hr=hr;x.ride=scooter(h,i);list.push(x)});
if(!list.length)return null;
var sorted=list.map(function(x){return x.level}).sort(function(a,b){return b-a}),level=sorted[Math.min(2,sorted.length-1)],low=sorted[sorted.length-1],why={};
list.forEach(function(x){x.why.forEach(function(k){why[k]=(why[k]||0)+Math.pow(4,Math.min(x.at[k],level))})});
var better=list.filter(function(x){return x.level===low}),bad=list.filter(function(x){return x.level>=level}),best=better.slice().sort(function(a,b){return Math.abs(a.f-20)-Math.abs(b.f-20)||a.hr-b.hr})[0];
var rideWhy={};list.forEach(function(x){x.ride.forEach(function(k){rideWhy[k]=(rideWhy[k]||0)+1})});var no=list.filter(function(x){return x.ride.length}).length,by=function(o){return Object.keys(o).sort(function(a,b){return o[b]-o[a]})};
return {date:date,level:level,name:LEVELS[level].name,why:level?by(why):[],best:{hr:best.hr,f:best.f,level:low},better:low<level?spans(better):'',bad:spans(bad),
scooter:{kind:!no?'go':no*2>list.length?'stop':'care',why:by(rideWhy),good:spans(list.filter(function(x){return !x.ride.length}))}}}
function spans(list){var out=[];list.forEach(function(x){var l=out[out.length-1];if(l&&l[1]===x.hr-1)l[1]=x.hr;else out.push([x.hr,x.hr])});return out.map(function(x){return x[0]+(x[0]===x[1]?'':'〜'+x[1])+'時'}).join('・')}
// 2つめの天気の元：ノルウェー気象研究所（MET Norway）の予報を Open-Meteo と同じ形にする。韓国・日本の時間（+9）
var MET=[['thunder',95],['heavysnow',75],['lightsnow',71],['snow',73],['sleet',66],['heavyrain',65],['lightrain',61],['rain',63],['fog',45],['partlycloudy',2],['cloudy',3],['fair',1],['clearsky',0]];
function metCode(s){s=s||'';for(var i=0;i<MET.length;i++)if(s.indexOf(MET[i][0])>=0)return MET[i][1];return null}
function fromMet(j){
var iso=function(ms){return new Date(ms+324e5).toISOString().slice(0,16)},ts=j.properties.timeseries,h={time:[],temperature_2m:[],apparent_temperature:[],relative_humidity_2m:[],precipitation:[],precipitation_probability:[],weather_code:[],wind_speed_10m:[]};
ts.forEach(function(x,k){var a=Date.parse(x.time),next=ts[k+1],b=next?Date.parse(next.time):a+36e5,n=Math.max(1,Math.round((b-a)/36e5)),d=x.data.instant.details,e=next?next.data.instant.details:d,one=x.data.next_1_hours,six=x.data.next_6_hours,blk=one||six||x.data.next_12_hours||{};
for(var q=0;q<n;q++){var m=function(key){return d[key]+(e[key]-d[key])*q/n},t=m('air_temperature'),w=m('wind_speed');
h.time.push(iso(a+q*36e5));h.temperature_2m.push(t);h.wind_speed_10m.push(w);h.relative_humidity_2m.push(m('relative_humidity'));h.apparent_temperature.push(t<=10?chill(t,w*3.6):t);
var pr=blk.details&&blk.details.precipitation_amount;h.precipitation.push(ok(pr)?pr/(one?1:6):0);h.precipitation_probability.push(null);h.weather_code.push(metCode(blk.summary&&blk.summary.symbol_code))}});
var D={time:[],temperature_2m_max:[],temperature_2m_min:[],weather_code:[],sunrise:[],sunset:[],precipitation_probability_max:[],precipitation_sum:[],wind_speed_10m_max:[]};
h.time.forEach(function(t,i){var k=D.time.indexOf(t.slice(0,10));if(k<0){k=D.time.push(t.slice(0,10))-1;D.temperature_2m_max.push(-99);D.temperature_2m_min.push(99);D.weather_code.push(null);D.sunrise.push('');D.sunset.push('');D.precipitation_probability_max.push(null);D.precipitation_sum.push(0);D.wind_speed_10m_max.push(0)}
D.temperature_2m_max[k]=Math.max(D.temperature_2m_max[k],h.temperature_2m[i]);D.temperature_2m_min[k]=Math.min(D.temperature_2m_min[k],h.temperature_2m[i]);D.precipitation_sum[k]+=h.precipitation[i];D.wind_speed_10m_max[k]=Math.max(D.wind_speed_10m_max[k],h.wind_speed_10m[i])});
var now=iso(Date.now()).slice(0,13),z=h.time.findIndex(function(t){return t.slice(0,13)===now});if(z<0)z=0;
var cur={time:h.time[z]};['temperature_2m','apparent_temperature','relative_humidity_2m','precipitation','weather_code','wind_speed_10m'].forEach(function(k){cur[k]=h[k][z]});
return {source:'MET Norway',current:cur,hourly:h,daily:D}}
return {KMH:KMH,FEEL:FEEL,ride:ride,shift:shift,felt:felt,LEVELS:LEVELS,TIPS:TIPS,hour:hour,scooter:scooter,day:day,fromMet:fromMet}});
