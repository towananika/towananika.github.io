import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
if (!globalThis.crypto) globalThis.crypto=webcrypto;
// 投稿管理の画像 /posts-img（2026-12-09）。権限は /posts と同じ。1時間リンクだけはログインなしでどこからでも取れる
let source=await readFile(new URL('../worker/chores-worker.js',import.meta.url),'utf8');
source=source.replace('import { DurableObject } from "cloudflare:workers";','class DurableObject {}');
source=source.replace(/from "(\.\/[^"\n]+)"/g,(_,path)=>'from '+JSON.stringify(new URL('../worker/'+path,import.meta.url).href));
const {HubDO}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const O='http://localhost:8899';
function setup(actor,kvd=new Map()){
 const users={staff:{id:'staff',member:true},nm:{id:'nm',sites:{nacha:{member:true}}},na:{id:'na',sites:{nacha:{member:true,admin:true}}},fan:{id:'fan'}};
 const kv={
  get:async(k)=>kvd.has(k)?kvd.get(k).v:null,
  getWithMetadata:async(k,t)=>kvd.has(k)?{value:t==='stream'?new ReadableStream():kvd.get(k).v,metadata:kvd.get(k).m}:{value:null,metadata:null},
  put:async(k,v,o)=>kvd.set(k,{v,m:o&&o.metadata,ttl:o&&o.expirationTtl}),
  delete:async(k)=>kvd.delete(k),
  list:async({prefix})=>({keys:[...kvd].filter(([k])=>k.startsWith(prefix)).map(([name,x])=>({name,metadata:x.m})),list_complete:true})};
 const hub=Object.create(HubDO.prototype);hub.ctx={storage:{get:async()=>undefined}};hub.env={ADMIN_IDS:'',NACHA_OWNER_IDS:'',CHORES:kv};
 hub.session=async()=>actor?{user:users[actor]}:null;
 const go=(req)=>hub.postsImg(req,req.headers.get('Origin')||'');
 const call=async(body)=>{const r=await go(new Request('https://w/posts-img',{method:'POST',headers:{Origin:O},body:JSON.stringify(body)}));return {status:r.status,...await r.json()};};
 const put=async(q,bytes,type='image/png')=>{const r=await go(new Request('https://w/posts-img?'+q,{method:'POST',headers:{Origin:O,'Content-Type':type},body:bytes}));return {status:r.status,...await r.json()};};
 const get=(q,origin=O)=>go(new Request('https://w/posts-img?'+q,{headers:origin?{Origin:origin}:{}}));
 return {kvd,call,put,get};
}
const PNG=new Uint8Array([137,80,78,71,1,2,3]);
test('NACHA admin uploads; members list, read and make a link; link works without login',async()=>{
 const a=setup('na');
 const u=await a.put('project=nacha&sns=x&date=2026-12-15&file=15-4.png&w=1920&h=1080',PNG);
 assert.equal(u.ok,true);assert.equal(u.item.w,1920);assert.equal(u.item.file,'15-4.png');
 assert.equal(a.kvd.has('pimg:nacha:x-2026-12:2026-12-15'),true);
 const m=setup('nm',a.kvd);
 const l=await m.call({op:'list',project:'nacha',name:'x-2026-12'});
 assert.deepEqual(Object.keys(l.items),['2026-12-15']);assert.equal(l.write,false);
 const g=await m.get('project=nacha&sns=x&date=2026-12-15');
 assert.equal(g.status,200);assert.equal(g.headers.get('Content-Type'),'image/png');assert.deepEqual(new Uint8Array(await g.arrayBuffer()),PNG);
 const k=await m.call({op:'link',project:'nacha',sns:'x',date:'2026-12-15'});
 assert.match(k.url,/^https:\/\/w\/posts-img\?t=[0-9a-f]{48}$/);
 const t=k.url.split('t=')[1];assert.equal(a.kvd.get('pimgl:'+t).ttl,3600);
 const o=await setup(null,a.kvd).get('t='+t,'https://typefully.com');
 assert.equal(o.status,200);assert.equal(o.headers.get('Access-Control-Allow-Origin'),'*');
 assert.equal((await setup(null,a.kvd).get('t='+'0'.repeat(48))).status,404);
});
test('members cannot upload or delete; others cannot read; no login is 401',async()=>{
 const m=setup('nm');
 assert.equal((await m.put('project=nacha&sns=x&date=2026-12-15',PNG)).status,403);
 assert.equal((await m.call({op:'delete',project:'nacha',sns:'x',date:'2026-12-15'})).status,403);
 assert.equal((await m.call({op:'list',project:'reel',name:'x-2026-12'})).status,403);
 assert.equal((await setup('fan').call({op:'list',project:'nacha',name:'x-2026-12'})).status,403);
 assert.equal((await setup(null).call({op:'list',project:'nacha',name:'x-2026-12'})).status,401);
 assert.equal((await setup(null).get('project=nacha&sns=x&date=2026-12-15')).status,401);
});
test('staff can delete; bad keys, types and origins are refused',async()=>{
 const s=setup('staff');
 assert.equal((await s.put('project=reel&sns=ig&date=2026-12-15',PNG,'image/jpeg')).ok,true);
 assert.equal((await s.call({op:'delete',project:'reel',sns:'ig',date:'2026-12-15'})).ok,true);
 assert.equal(s.kvd.size,0);
 assert.equal((await s.put('project=nacha&sns=x&date=12-15',PNG)).status,400);
 assert.equal((await s.put('project=other&sns=x&date=2026-12-15',PNG)).status,400);
 assert.equal((await s.put('project=nacha&sns=x&date=2026-12-15',PNG,'text/html')).status,400);
 const hub=Object.create(HubDO.prototype);
 const r=await hub.postsImg(new Request('https://w/posts-img',{method:'POST',headers:{Origin:'https://evil.example'},body:'{}'}),'https://evil.example');
 assert.equal(r.status,403);
});
// 動画の一時置き場（2026-12-09）。プロジェクトごとに1本・3日で消える・20MB ずつ分けて置く
test('video slot: admin uploads (split into 20MB parts), member reads info and link, link streams it back',async()=>{
 const a=setup('na');
 const big=new Uint8Array(41_000_000);for(let i=0;i<big.length;i+=997)big[i]=i%251;
 const u=await a.put('project=nacha&slot=video&file=a.mp4&w=1080&h=1920&dur=21.57',big,'video/mp4');
 assert.equal(u.ok,true);assert.equal(u.item.size,41_000_000);assert.equal(u.item.dur,21.6);assert.equal(u.item.id,undefined);
 const parts=[...a.kvd.keys()].filter(k=>/^pvid:nacha:[0-9a-f]{16}:\d$/.test(k));
 assert.equal(parts.length,3);assert.equal(a.kvd.get('pvid:nacha').ttl,259200);assert.equal(a.kvd.get(parts[0]).ttl,259200);
 const m=setup('nm',a.kvd);
 const info=await m.call({op:'vinfo',project:'nacha'});
 assert.equal(info.item.file,'a.mp4');assert.equal(info.write,false);assert.ok(info.until);
 const k=await m.call({op:'vlink',project:'nacha'});
 assert.match(k.url,/^https:\/\/w\/posts-img\?v=[0-9a-f]{48}$/);
 const o=await setup(null,a.kvd).get('v='+k.url.split('v=')[1],'https://www.tiktok.com');
 assert.equal(o.status,200);assert.equal(o.headers.get('Access-Control-Allow-Origin'),'*');assert.equal(o.headers.get('Content-Type'),'video/mp4');
 const back=new Uint8Array(await o.arrayBuffer());assert.equal(back.length,big.length);assert.deepEqual(back.subarray(20_000_000-5,20_000_005),big.subarray(20_000_000-5,20_000_005));assert.equal(back[40_999_999-(40_999_999%997)],big[40_999_999-(40_999_999%997)]);
 assert.equal((await setup(null,a.kvd).get('v='+'0'.repeat(48))).status,404);
});
test('video slot: new upload replaces the old one; members cannot upload or delete; admin deletes',async()=>{
 const a=setup('na');
 await a.put('project=nacha&slot=video&file=a.mp4',new Uint8Array(10),'video/mp4');
 const firstParts=[...a.kvd.keys()].filter(k=>k.startsWith('pvid:nacha:'));
 await a.put('project=nacha&slot=video&file=b.mp4',new Uint8Array(20),'video/mp4');
 firstParts.forEach(k=>assert.equal(a.kvd.has(k),false));
 assert.equal((await a.call({op:'vinfo',project:'nacha'})).item.file,'b.mp4');
 const m=setup('nm',a.kvd);
 assert.equal((await m.put('project=nacha&slot=video&file=c.mp4',new Uint8Array(5),'video/mp4')).status,403);
 assert.equal((await m.call({op:'vdel',project:'nacha'})).status,403);
 assert.equal((await setup('fan',a.kvd).call({op:'vinfo',project:'nacha'})).status,403);
 assert.equal((await a.put('project=nacha&file=c.mp4',new Uint8Array(5),'video/mp4')).status,400);
 assert.equal((await a.call({op:'vdel',project:'nacha'})).ok,true);
 assert.equal([...a.kvd.keys()].filter(k=>k.startsWith('pvid')).length,0);
 assert.equal((await a.call({op:'vinfo',project:'nacha'})).item,null);
 assert.equal((await a.call({op:'vlink',project:'nacha'})).status,404);
});
// 1日に何枚も（候補1〜4。2026-12-29）。軽い画像と原寸を分け、投稿する1枚を選ぶ
test('candidates: full + small, pick decides what link returns, delete clears the pick, single image still works',async()=>{
 const a=setup('na'),q='project=nacha&sns=x&date=2027-01-02',B=new Uint8Array([9,9]);
 assert.equal((await a.put(q+'&n=2&file=2-2.png&w=1672&h=941',PNG)).ok,true);
 const full=a.kvd.get('pimg:nacha:x-2027-01:2027-01-02:2');assert.ok(full);
 assert.deepEqual((await a.call({op:'list',project:'nacha',name:'x-2027-01'})).cands,{});
 assert.equal((await a.put(q+'&n=2&th=1&size=7&type=image/png&file=2-2.png&w=1672&h=941',B,'image/jpeg')).ok,true);
 const m=setup('nm',a.kvd);
 let l=await m.call({op:'list',project:'nacha',name:'x-2027-01'});
 assert.deepEqual(l.items,{});assert.equal(l.cands['2027-01-02'][2].w,1672);assert.equal(l.cands['2027-01-02'][2].size,7);assert.deepEqual(l.picks,{});
 const s=await m.get(q+'&n=2&th=1');assert.equal(s.headers.get('Content-Type'),'image/jpeg');assert.deepEqual(new Uint8Array(await s.arrayBuffer()),B);
 assert.deepEqual(new Uint8Array(await (await m.get(q+'&n=2')).arrayBuffer()),PNG);
 const link={op:'link',project:'nacha',sns:'x',date:'2027-01-02'},pick={...link,op:'pick'};
 assert.equal((await m.call(link)).status,404);
 assert.equal((await m.call({...pick,n:2})).status,403);
 assert.equal((await a.call({...pick,n:3})).status,404);
 assert.equal((await a.call({...pick,n:2})).ok,true);
 assert.equal((await m.call(link)).file,'2-2.png');
 assert.equal((await m.call({op:'list',project:'nacha',name:'x-2027-01'})).picks['2027-01-02'],2);
 // 仮の採用：印が付き、選び直す（確定にする）と消える
 const tents=async()=>(await m.call({op:'list',project:'nacha',name:'x-2027-01'})).tents;
 assert.deepEqual(await tents(),{});
 assert.equal((await a.call({...pick,n:2,tent:true})).tent,true);assert.deepEqual(await tents(),{'2027-01-02':true});
 assert.equal((await m.call(link)).file,'2-2.png');
 assert.equal((await a.call({...pick,n:2})).tent,false);assert.deepEqual(await tents(),{});
 // バツ：付けても画像は残り、書かなければ前のまま、選ぶと外れる
 const bads=async()=>(await m.call({op:'list',project:'nacha',name:'x-2027-01'})).bads;
 assert.equal((await a.call({...pick,ns:[],bad:[2]})).ok,true);assert.deepEqual(await bads(),{'2027-01-02':[2]});assert.equal((await m.get(q+'&n=2')).status,200);
 assert.deepEqual((await a.call({...pick,ns:[]})).bad,[2]);assert.equal((await a.call({...pick,ns:[],bad:['x']})).status,400);assert.equal((await m.call({...pick,ns:[],bad:[]})).status,403);
 assert.deepEqual((await a.call({...pick,ns:[2],tent:true})).bad,[]);assert.deepEqual(await bads(),{});
 await a.call({...pick,ns:[],bad:[2]});
 assert.equal((await a.call({...link,op:'delete',n:2})).ok,true);
 assert.deepEqual([...a.kvd.keys()].filter(k=>!k.startsWith('pimgl:')),[]);
 for(const n of ['0','21','x','1:2'])assert.equal((await a.put(q+'&n='+n,PNG)).status,400);
 assert.equal((await a.put(q+'&th=1',B)).status,400);
 assert.equal((await a.put(q+'&n=1&th=1',new Uint8Array(400001),'image/jpeg')).status,413);
 assert.equal((await setup('fan',a.kvd).get(q+'&n=2&th=1')).status,403);
 assert.equal((await setup(null,a.kvd).get(q+'&n=2&th=1')).status,401);
});
// 消えない（2026-12-29「投稿してから１ヶ月は保管するように」）。軽い形への置きかえは、書ける人・PNG・小さくなる・途中で入れかわっていない ときだけ
test('no expiry; repack swaps a PNG for a smaller lossless WebP and keeps the name; store lists only unpicked old images',async()=>{
 const a=setup('na'),q='project=nacha&sns=x&date=2026-01-05',big=new Uint8Array(200),webp=(x)=>{const b=new Uint8Array(60);b.set(new TextEncoder().encode('RIFF0000WEBP'+x));return b};
 for(const n of [1,2,3]){assert.equal((await a.put(q+'&n='+n+'&file=5-'+n+'.png&w=16&h=9',big)).ok,true);await a.put(q+'&n='+n+'&th=1&size=200&type=image/png&file=5-'+n+'.png',PNG,'image/jpeg');}
 await a.put(q+'&file=old.png',big);
 for(const [k,v] of a.kvd){assert.equal(v.ttl,undefined,k);assert.equal(v.m.until,undefined);}
 const full='pimg:nacha:x-2026-01:2026-01-05';a.kvd.get(full+':1').m.at='2026-01-01T00:00:00Z';const at=(await a.call({op:'list',project:'nacha',name:'x-2026-01'})).cands['2026-01-05'][1].at,p=q+'&n=1&pack=1&at='+encodeURIComponent(at);
 assert.equal((await a.put(p,webp('VP8 '),'image/webp')).status,409);assert.equal((await a.put(p,big)).status,409);
 assert.equal((await a.put(q+'&n=1&pack=1&at=x',webp('VP8L'),'image/webp')).status,409);assert.equal((await a.put(q+'&n=9&pack=1&at=x',webp('VP8L'),'image/webp')).status,404);
 assert.equal((await setup('nm',a.kvd).put(p,webp('VP8L'),'image/webp')).status,403);
 a.kvd.get('pimgs:nacha:x-2026-01:2026-01-05:1').m.until='2027-03-01';
 const r=await a.put(p,webp('VP8L'),'image/webp');assert.equal(r.item.size,60);assert.equal(r.item.was,200);assert.equal(r.item.file,'5-1.png');
 const m=a.kvd.get('pimgs:nacha:x-2026-01:2026-01-05:1').m;assert.equal(m.until,undefined);assert.equal(m.size,60);assert.equal(m.type,'image/webp');
 assert.equal((await a.put(q+'&n=0&pack=1&at='+encodeURIComponent(a.kvd.get(full).m.at),webp('VP8L'),'image/webp')).ok,true);
 assert.equal((await a.call({op:'store',project:'nacha'})).olds.length,0);
 await a.call({op:'pick',project:'nacha',sns:'x',date:'2026-01-05',ns:[1]});
 const s=await a.call({op:'store',project:'nacha'});assert.deepEqual(s.olds.map(x=>x.n).sort(),[0,2,3]);assert.equal(s.bytes,60+200+200+60+7*3);
 assert.equal((await setup('nm',a.kvd).call({op:'store',project:'nacha'})).status,403);
 const l=await a.call({op:'link',project:'nacha',sns:'x',date:'2026-01-05'});assert.equal(l.file,'5-1.webp');
 const o=await setup(null,a.kvd).get('t='+l.url.split('t=')[1]);assert.equal(o.headers.get('Content-Type'),'image/webp');assert.match(o.headers.get('Content-Disposition'),/5-1\.webp/);
});
test('near-full notice for writers; strong compression only for month-old picked images, once',async()=>{
 const a=setup('na'),q='project=nacha&sns=x&date=2026-01-05',w=new Uint8Array(60);w.set(new TextEncoder().encode('RIFF0000WEBPVP8 '));
 await a.put(q+'&n=1&file=5-1.png',new Uint8Array(200));await a.put(q+'&n=1&th=1',PNG,'image/jpeg');await a.call({op:'pick',project:'nacha',sns:'x',date:'2026-01-05',ns:[1]});
 const at=encodeURIComponent(a.kvd.get('pimgs:nacha:x-2026-01:2026-01-05:1').m.at);
 assert.equal((await a.call({op:'store',project:'nacha'})).keeps.length,1);
 assert.equal((await a.put('project=nacha&sns=x&date=2099-01-05&n=1',PNG)).ok,true);await a.put('project=nacha&sns=x&date=2099-01-05&n=1&th=1',PNG,'image/jpeg');
 assert.equal((await a.put('project=nacha&sns=x&date=2099-01-05&n=1&pack=2&at='+at,w,'image/webp')).status,409);
 assert.equal((await a.put(q+'&n=1&pack=2&at='+at,w,'image/webp')).item.strong,true);
 assert.equal((await a.put(q+'&n=1&pack=2&at='+at,w.slice(0,40),'image/webp')).status,409);
 assert.equal((await a.call({op:'store',project:'nacha'})).keeps.length,0);
 assert.equal((await a.call({op:'list',project:'nacha',name:'x-2026-01'})).near,undefined);
 const b=setup('na');b.kvd.set('pimg:reel:x-2026-01:2026-01-01',{v:PNG,m:{size:650_000_000}});
 assert.equal((await b.call({op:'list',project:'nacha',name:'x-2026-01'})).near.bytes,650_000_000);
 assert.equal((await setup('nm',b.kvd).call({op:'list',project:'nacha',name:'x-2026-01'})).near,undefined);
});
test('uploads stop before the free storage is full',async()=>{
 const a=setup('na');a.kvd.set('pimg:reel:x-2026-01:2026-01-01',{v:PNG,m:{size:799_999_999}});
 const r=await a.put('project=nacha&sns=x&date=2026-01-05&n=1',PNG);assert.equal(r.status,507);assert.equal(r.error,'full');
});
// 入れる専用の合言葉（15分・その月だけ・まだない番号だけ。2026-12-29）
test('upload ticket: writers only, one month, empty slots only, no read, pick or delete',async()=>{
 const a=setup('na'),token='ab'.repeat(24),hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))].map(x=>x.toString(16).padStart(2,'0')).join(''),req={op:'uplink',project:'nacha',sns:'x',month:'2027-01',hash};
 assert.equal((await setup('nm',a.kvd).call(req)).status,403);
 assert.equal((await setup(null,a.kvd).call(req)).status,401);
 assert.equal((await a.call({...req,hash:token})).status,400);
 assert.equal((await a.call(req)).sec,900);assert.equal(a.kvd.get('pimgu:'+hash).ttl,900);
 const o=setup(null,a.kvd),u='u='+token+'&project=nacha&sns=x&date=2027-01-05&n=2';
 assert.equal((await o.put(u,PNG)).ok,true);assert.equal((await o.put(u+'&th=1&size=7',PNG,'image/jpeg')).ok,true);
 assert.equal((await o.put(u,PNG)).status,409);
 assert.equal((await o.put(u.replace('2027-01-05','2027-02-05'),PNG)).status,401);
 assert.equal((await o.put(u.replace('=nacha','=hiyoko'),PNG)).status,401);
 assert.equal((await o.put(u.replace('&n=2',''),PNG)).status,400);
 assert.equal((await o.put(u.replace(token,'0'.repeat(48)),PNG)).status,401);
 assert.equal((await o.get(u)).status,400);
 assert.equal((await o.put('u='+token,JSON.stringify({op:'delete',project:'nacha',sns:'x',date:'2027-01-05',n:2}),'application/json')).status,400);
 assert.equal((await o.put(u+'&slot=video',PNG,'video/mp4')).status,400);
 assert.equal((await o.call({op:'pick',project:'nacha',sns:'x',date:'2027-01-05',n:2})).status,401);
});
// 何枚でも選ぶ（2026-12-29「一つまたは複数枚を選択」「それは確定イメージである」）。並びが投稿の順、0 は前からある1日1枚の画像
test('several picks: order kept, legacy image is number 0, none can be chosen, delete drops only that one, old single picks still read',async()=>{
 const a=setup('na'),q='project=nacha&sns=x&date=2027-01-02',day={project:'nacha',sns:'x',date:'2027-01-02'},pick=(ns,more)=>a.call({...day,op:'pick',ns,...more}),list=async()=>{const l=await a.call({op:'list',project:'nacha',name:'x-2027-01'});return [l.sels['2027-01-02'],l.picks['2027-01-02'],l.tents['2027-01-02']]};
 const link=async()=>{const r=await a.call({...day,op:'link'});return r.status===200?r.file:r.status};
 await a.put(q+'&file=old.png',new Uint8Array([5]));
 for(const n of [1,3,12]){assert.equal((await a.put(q+'&n='+n+'&file=2-'+n+'.png',PNG)).ok,true);assert.equal((await a.put(q+'&n='+n+'&th=1&file=2-'+n+'.png',PNG,'image/jpeg')).ok,true);}
 assert.equal(await link(),'old.png');assert.deepEqual(await list(),[undefined,undefined,undefined]);
 assert.deepEqual((await pick([12,1])).ns,[12,1]);assert.deepEqual(await list(),[[12,1],12,undefined]);assert.equal(await link(),'2-12.png');
 assert.deepEqual(new Uint8Array(await (await a.get(q+'&n=0')).arrayBuffer()),new Uint8Array([5]));
 assert.equal((await pick([0,3],{tent:true})).tent,true);assert.deepEqual(await list(),[[0,3],0,true]);assert.equal(await link(),'old.png');
 for(const bad of [[1,1],[21],[-1],['1'],'1',[1.5]])assert.equal((await pick(bad)).status,400);
 assert.equal((await pick([2])).status,404);assert.equal((await setup('nm',a.kvd).call({...day,op:'pick',ns:[1]})).status,403);
 assert.equal((await a.call({...day,op:'delete',n:3})).ok,true);assert.deepEqual(await list(),[[0],0,true]);
 assert.equal((await pick([])).ok,true);assert.deepEqual(await list(),[[],undefined,undefined]);assert.equal(await link(),404);assert.equal((await a.get(q)).status,404);
 a.kvd.set('pimgp:nacha:x-2027-01:2027-01-02',{v:'1',m:{n:1}});assert.deepEqual(await list(),[[1],1,undefined]);assert.equal(await link(),'2-1.png');
});
// 予約管理に出す日ごとの状態（2026-12-30「全部罰になったらイメージ必要、確定されたらGO」）
test('states: confirmed, tentative or unpicked, all rejected; readers only',async()=>{
 const a=setup('na'),day=(d)=>({project:'nacha',sns:'x',date:d}),st=async()=>(await a.call({op:'states',project:'nacha'})).days['x-2027-02'];
 for(const d of ['2027-02-01','2027-02-02','2027-02-03'])for(const n of [1,2]){await a.put(`project=nacha&sns=x&date=${d}&n=${n}&file=a.png`,PNG);await a.put(`project=nacha&sns=x&date=${d}&n=${n}&th=1&file=a.png`,PNG,'image/jpeg');}
 await a.put('project=nacha&sns=x&date=2027-02-04&file=old.png',PNG);
 await a.call({...day('2027-02-01'),op:'pick',ns:[2]});await a.call({...day('2027-02-02'),op:'pick',ns:[1],tent:true});
 assert.deepEqual(await st(),{'2027-02-01':'ok','2027-02-02':'tmp','2027-02-03':'tmp','2027-02-04':'ok'});
 await a.call({...day('2027-02-03'),op:'pick',ns:[],bad:[1,2]});assert.equal((await st())['2027-02-03'],'no');
 assert.equal((await setup('nm',a.kvd).call({op:'states',project:'nacha'})).status,200);
 assert.equal((await setup('fan',a.kvd).call({op:'states',project:'nacha'})).status,403);
 assert.equal((await setup(null,a.kvd).call({op:'states',project:'nacha'})).status,401);
});
