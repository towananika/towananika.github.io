import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
// 投稿管理の共有リンク（2026-12-30）。中身はぜんぶ作りもの
let source=await readFile(new URL('../worker/chores-worker.js',import.meta.url),'utf8');
source=source.replace('import { DurableObject } from "cloudflare:workers";','class DurableObject {}');
source=source.replace(/from "(\.\/[^"\n]+)"/g,(_,path)=>'from '+JSON.stringify(new URL('../worker/'+path,import.meta.url).href));
const {HubDO}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const O='http://localhost:8899';
function setup(){
 const kvd=new Map(),st=new Map(),reads=[];
 const kv={
  get:async(k,t)=>{reads.push(k);const v=kvd.has(k)?kvd.get(k).v:null;return v&&t==='json'?JSON.parse(v):v;},
  getWithMetadata:async(k)=>{reads.push(k);return kvd.has(k)?{value:kvd.get(k).v,metadata:kvd.get(k).m}:{value:null,metadata:null};},
  list:async({prefix})=>({keys:[...kvd].filter(([k])=>k.startsWith(prefix)).map(([name,x])=>({name,metadata:x.m})),list_complete:true})};
 const put=(k,v,m)=>kvd.set(k,{v,m});
 const day=(date,t)=>({date,theme:'テーマ',memo:'SECRET-memo',phase:'SECRET-phase',drive:{1:'https://drive.google.com/SECRET'},image:{has:true,file:'SECRET.png'},reply:'リプ',newField:'SECRET-new',slots:[{time:'20:00',label:'投稿',en:t,enOrig:'SECRET-orig',prompt:'SECRET-prompt',extras:[{label:'x',text:'SECRET-extra'}],replyDone:{by:'SECRET-by'}}]});
 put('nin:posts-x-2027-01',JSON.stringify({title:'t',savedBy:'SECRET-who',days:[day('1/1','NACHA text'),day('1/2','two'),day('1/3','three')]}));
 put('nin:posts-ail-2027-01',JSON.stringify({days:[]}));
 put('posts:reel:x-2027-01',JSON.stringify({days:[day('1/1','REEL text')]}));
 for(const n of [1,2,3]){put('pimg:nacha:x-2027-01:2027-01-01:'+n,'full'+n,{at:'a'+n,by:'SECRET-by',type:'image/webp',file:'SECRET'});put('pimgs:nacha:x-2027-01:2027-01-01:'+n,'small'+n,{thType:'image/jpeg'});}
 put('pimgp:nacha:x-2027-01:2027-01-01','2',{ns:[2],tent:true,bad:[3]});
 put('pimg:nacha:x-2027-01:2027-01-02','old',{at:'o',type:'image/png'});
 put('pimg:nacha:x-2027-01:2027-01-03:1','cand',{at:'c',type:'image/png'});
 put('pimg:reel:x-2027-01:2027-01-01:1','reel',{at:'r',type:'image/png'});put('pimgp:reel:x-2027-01:2027-01-01','1',{ns:[1]});
 const hub=Object.create(HubDO.prototype);hub.ctx={storage:{get:async(k)=>st.get(k),put:async(k,v)=>void st.set(k,v)}};hub.env={CHORES:kv};
 const admin=async(body)=>{const r=await hub.postsShares(new Request('https://w/board/posts-shares',body?{method:'POST',body:JSON.stringify(body)}:{}),O);return {status:r.status,...await r.json()};};
 const raw=(body,origin=O)=>hub.postsView(new Request('https://w/posts-view',{method:'POST',body:JSON.stringify(body)}),origin);
 const view=async(body)=>{const r=await raw(body);return {status:r.status,...await r.json()};};
 return {admin,view,raw,st,hub,reads,kvd};
}
test('one link shows one project, only the fields meant for sharing',async()=>{
 const s=setup(),m=await s.admin({op:'make',project:'nacha',days:30,note:'めも'});
 assert.equal(m.status,200);assert.equal(m.shares[0].project,'nacha');assert.equal(m.shares[0].hash,undefined);
 const o=await s.view({token:m.token,project:'reel'});
 assert.equal(o.project,'nacha');assert.deepEqual(o.names,['x-2027-01']);
 const d=await s.view({token:m.token,project:'reel',name:'x-2027-01'});
 assert.equal(d.doc.days[0].slots[0].en,'NACHA text');assert.equal(d.doc.days[0].reply,'リプ');
 assert.ok(!JSON.stringify(d).includes('SECRET'));
 assert.deepEqual(d.imgs,{'2027-01-01':{ns:[2],tent:true,at:'a2'},'2027-01-02':{ns:[0],tent:false,at:'o'}});
 assert.equal((await s.view({token:m.token,name:'ail-2027-01'})).status,400);
 assert.equal((await s.view({token:m.token,name:'x-2027-02'})).status,404);
});
test('images: only the chosen one, never other candidates',async()=>{
 const s=setup(),{token}=await s.admin({op:'make',project:'nacha',days:0});
 const img=async(date,n,th)=>{const r=await s.raw({token,sns:'x',date,n,th});return r.status===200?[r.headers.get('content-type'),await r.text()]:r.status;};
 assert.deepEqual(await img('2027-01-01',2,true),['image/jpeg','small2']);
 assert.deepEqual(await img('2027-01-01',2),['image/webp','full2']);
 assert.equal(await img('2027-01-01',1),404);assert.equal(await img('2027-01-01',3),404);assert.equal(await img('2027-01-03',1),404);
 assert.deepEqual(await img('2027-01-02',0,true),['image/png','old']);
 assert.equal(await img('../x',1),400);assert.equal(await img('2027-01-01',99),400);
});
test('revoked, expired, wrong and foreign links are refused at once, even with a warm memo',async()=>{
 const s=setup(),m=await s.admin({op:'make',project:'nacha',days:7}),q={token:m.token,name:'x-2027-01'};
 assert.equal((await s.view(q)).status,200);
 assert.equal((await s.view({token:'0'.repeat(48),name:'x-2027-01'})).status,404);
 assert.equal((await s.view({name:'x-2027-01'})).status,404);
 assert.equal((await s.raw(q,'https://evil.example')).status,403);
 const list=s.st.get('board:postshares');s.st.set('board:postshares',list.map((v)=>({...v,exp:1})));
 assert.equal((await s.view(q)).status,404);
 s.st.set('board:postshares',list);
 const r=await s.admin({op:'revoke',id:m.shares[0].id});assert.equal(r.shares[0].state,'revoked');assert.equal(r.shares[0].token,'');
 assert.equal((await s.view(q)).status,404);
 assert.equal((await s.raw({token:m.token,sns:'x',date:'2027-01-01',n:2})).status,404);
});
test('making a link needs a known project and period; an inquiry link does not open posts',async()=>{
 const s=setup();
 assert.equal((await s.admin({op:'make',project:'zzz',days:7})).status,400);
 assert.equal((await s.admin({op:'make',project:'nacha',days:5})).status,400);
 const t='a'.repeat(48);s.st.set('board:inqshares',[{hash:'b'.repeat(64),exp:0,token:t}]);
 assert.equal((await s.view({token:t})).status,404);
});
test('only the owner reaches the link list',async()=>{
 const s=setup();
 const r=await s.hub.board('posts-shares',new Request('https://w/board/posts-shares'),O);
 assert.equal(r.status,401);
 const src=await readFile(new URL('../worker/chores-worker.js',import.meta.url),'utf8');
 assert.ok(src.indexOf('if (!who || !who.owner) return json({ error: "owner" }')<src.indexOf('if (op === "posts-shares")'));
});
