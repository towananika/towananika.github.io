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
