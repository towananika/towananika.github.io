import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
if (!globalThis.crypto) globalThis.crypto=webcrypto;
// 投稿管理の共通の置き場所 /posts（2026-12-08）。NACHA は今までの nin:posts- を使い、ハブの関係者は全プロジェクト、NACHA の人は NACHA だけ。
let source=await readFile(new URL('../worker/chores-worker.js',import.meta.url),'utf8');
source=source.replace('import { DurableObject } from "cloudflare:workers";','class DurableObject {}');
source=source.replace(/from "(\.\/[^"\n]+)"/g,(_,path)=>'from '+JSON.stringify(new URL('../worker/'+path,import.meta.url).href));
const {HubDO}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
function setup(actor){
 const users={staff:{id:'staff',member:true},nm:{id:'nm',sites:{nacha:{member:true}}},na:{id:'na',sites:{nacha:{member:true,admin:true}}},fan:{id:'fan'}};
 const kvd=new Map([['nin:posts-x-2026-12',{v:JSON.stringify({sns:'x',month:'2026-12',days:[{date:'12/1'}]}),m:{title:'X Dec',days:1}}]]);
 const kv={get:async(k)=>kvd.has(k)?JSON.parse(kvd.get(k).v):null,put:async(k,v,o)=>kvd.set(k,{v,m:o&&o.metadata}),list:async({prefix})=>({keys:[...kvd].filter(([k])=>k.startsWith(prefix)).map(([name,x])=>({name,metadata:x.m})),list_complete:true})};
 const hub=Object.create(HubDO.prototype);hub.ctx={storage:{get:async()=>undefined}};hub.env={ADMIN_IDS:'',NACHA_OWNER_IDS:'',CHORES:kv};
 hub.session=async()=>actor?{user:users[actor]}:null;
 const call=async(body)=>{const r=await hub.postsAll(new Request('https://test/posts',{method:'POST',headers:{Origin:'http://localhost:8899'},body:JSON.stringify(body)}),'http://localhost:8899');return {status:r.status,...await r.json()};};
 return {kvd,call};
}
test('hub staff reads NACHA from the same key as the NACHA page and writes any project',async()=>{
 const c=setup('staff');
 const me=await c.call({op:'me'});assert.deepEqual(me.projects.map((p)=>p.id),['hiyoko','nacha','reel','yuyu','ret']);
 const l=await c.call({op:'list',project:'nacha'});assert.equal(l.list[0].name,'x-2026-12');assert.equal(l.write,true);
 assert.equal((await c.call({op:'get',project:'nacha',name:'x-2026-12'})).days.length,1);
 assert.equal((await c.call({op:'put',project:'hiyoko',name:'ig-2027-01',doc:{sns:'ig',month:'2027-01',days:[]}})).ok,true);
 assert.equal(c.kvd.has('posts:hiyoko:ig-2027-01'),true);
});
test('NACHA members only see NACHA; only NACHA admins write',async()=>{
 const m=setup('nm');
 assert.deepEqual((await m.call({op:'me'})).projects,[{id:'nacha',write:false}]);
 assert.equal((await m.call({op:'list',project:'reel'})).status,403);
 assert.equal((await m.call({op:'put',project:'nacha',name:'x-2026-12',doc:{days:[]}})).status,403);
 const a=setup('na');
 assert.equal((await a.call({op:'put',project:'nacha',name:'x-2026-12',doc:{days:[{date:'12/1',memo:'hi'}]}})).ok,true);
 assert.equal(JSON.parse(a.kvd.get('nin:posts-x-2026-12').v).days[0].memo,'hi');
});
test('no login is 401, general users 403, bad names rejected',async()=>{
 assert.equal((await setup(null).call({op:'me'})).status,401);
 assert.equal((await setup('fan').call({op:'me'})).status,403);
 assert.equal((await setup('staff').call({op:'get',project:'nacha',name:'../x'})).status,400);
 assert.equal((await setup('staff').call({op:'list',project:'other'})).status,400);
});
