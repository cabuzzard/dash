// worker/spec/ in the worker (Dec 3, 2026 cutover): the bundled copy, the repo read/commit path (GitHub contents API,
// mocked here), the design-build gate, the Contract excerpt, GET /spec, and the brief importer's new-type commit.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{webcrypto,createHash}=require('node:crypto');
const {validate,unpack}=require('../shared/information-flow.js');
const src=fs.readFileSync('worker/worker.js','utf8').replace(/\r\n/g,'\n');   // a Windows checkout may have CRLF
const FILES={flow:fs.readFileSync('worker/spec/flow.json','utf8'),asset:fs.readFileSync('worker/spec/asset-flow.json','utf8'),md:fs.readFileSync('worker/spec/flow.md','utf8')};
const slice=(from,to)=>{const a=src.indexOf(from),b=src.indexOf(to,a);assert.ok(a>=0&&b>a,'worker.js markers moved: '+from);return src.slice(a,b);};
const SPEC_BLOCK=slice('// ── Spec (worker/spec/) — the one top','// Governance unlocks are purpose-bound');
const IMP_BLOCK=slice('// approve a NEW type: Asset Flow node','async function briefImportApply');
const b64=t=>Buffer.from(t,'utf8').toString('base64').replace(/(.{60})/g,'$1\n');   // GitHub wraps base64 at 60 columns

// A fake GitHub: one file per path with a sha; a PUT must carry the current sha (else 409), like the contents API.
function github(files){
  const repo=new Map(Object.entries(files).map(([p,t],i)=>[p,{text:t,sha:'s'+i}])),calls=[];let n=0;
  const fetch=async(url,opt={})=>{const m=String(url).match(/^https:\/\/api\.github\.com\/repos\/cabuzzard\/dash\/contents\/([^?]+)(\?ref=main)?$/);
    calls.push({url,method:opt.method||'GET',body:opt.body?JSON.parse(opt.body):null,auth:(opt.headers||{}).Authorization});
    if(!m)return {ok:false,status:404,json:async()=>({message:'Not Found'})};const f=repo.get(m[1]);
    if((opt.method||'GET')==='GET')return f?{ok:true,status:200,json:async()=>({content:b64(f.text),sha:f.sha})}:{ok:false,status:404,json:async()=>({message:'Not Found'})};
    const body=JSON.parse(opt.body);if(!f||body.sha!==f.sha)return {ok:false,status:409,json:async()=>({message:'sha does not match'})};
    f.text=Buffer.from(body.content,'base64').toString('utf8');f.sha='c'+(++n);return {ok:true,status:200,json:async()=>({commit:{sha:'commit'+n}})};};
  return {fetch,repo,calls};
}
function kv(init={}){const map=new Map(Object.entries(init).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)]));
  return {map,get:async(k,t)=>{const v=map.get(k);return v==null?null:t==='json'?JSON.parse(v):v;},put:async(k,v)=>{map.set(k,v);},list:async({prefix})=>({keys:[...map.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name}))})};}
function load(gh,extra=''){
  const ctx=vm.createContext({SPEC_FLOW_JSON:FILES.flow,SPEC_ASSET_FLOW_JSON:FILES.asset,SPEC_FLOW_MD:FILES.md,crypto:webcrypto,TextEncoder,TextDecoder,btoa,atob,Uint8Array,fetch:gh.fetch,console,
    cpcNorm:s=>String(s||'').trim().toLowerCase().replace(/&/g,'and').replace(/\s+/g,' '),ivNorm:x=>String(x||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()});
  vm.runInContext(SPEC_BLOCK+extra,ctx);return ctx;
}
const files=()=>({'worker/spec/flow.json':FILES.flow,'worker/spec/asset-flow.json':FILES.asset});
const ENV=(trades=kv())=>({GITHUB_TOKEN:'test-token\n',TRADES:trades});

test('the deployed copy is the bundled file, parsed fresh on every read',()=>{
  const c=load(github(files()));const a=c.specTable('informationflowgraph');
  assert.equal(a.rows.length,50);assert.equal(c.specTable('assetflowgraph').rows.length,228); // was 229: the Offer<->Lead List feeds pair became one syncs-with edge (Dec 4, 2026)assert.equal(c.specTable('currentmethods'),null);
  a.rows.length=0;assert.equal(c.specTable('informationflowgraph').rows.length,50);
});
test('the tab reads the repo copy; equal bytes say so; no token or an unreadable repo falls back to the deployed copy',async()=>{
  const gh=github(files());let c=load(gh);
  const L=await c.specLatest(ENV(),'informationflowgraph');assert.equal(L.source,'repo = deployed');assert.equal(L.table.rows.length,50);assert.equal(gh.calls[0].auth,'Bearer test-token');
  c=load(gh);const none=await c.specLatest({TRADES:kv()},'assetflowgraph');assert.equal(none.source,'deployed');assert.match(none.error,/GITHUB_TOKEN not set/);
  c=load(github({}));const gone=await c.specLatest(ENV(),'assetflowgraph');assert.equal(gone.source,'deployed');assert.match(gone.error,/\(404\)/);
});
test('a commit writes the exact UTF-8 JSON with the sha it read; this isolate sees it before the repo read does',async()=>{
  const gh=github(files()),c=load(gh),label='Ünïcode — test “type”';
  const r=await c.specRepoCommit(ENV(),'assetflowgraph',t=>{t.rows.push({id:'nx',cells:{kind:'node',label,role:'Widget',interview:'None',x:'1',y:'2'}});t.at=Date.now()+1000;return t;},'Asset Flow: test');
  assert.equal(r.commit,'commit1');assert.equal(r.path,'worker/spec/asset-flow.json');
  const put=gh.calls.find(x=>x.method==='PUT');assert.equal(put.body.sha,'s1');assert.equal(put.body.branch,'main');assert.equal(put.body.message,'Asset Flow: test');
  const written=gh.repo.get('worker/spec/asset-flow.json').text;assert.equal(written,JSON.stringify(JSON.parse(written)));assert.ok(written.includes(label));
  gh.repo.get('worker/spec/asset-flow.json').text=FILES.asset;   // a stale read after the commit
  const L=await c.specLatest(ENV(),'assetflowgraph');assert.equal(L.source,'repo (redeploy pending)');assert.ok(L.table.rows.some(x=>x.cells.label===label));
});
test('a commit made in between is never overwritten; nothing to change commits nothing; no token refuses',async()=>{
  const gh=github(files()),c=load(gh);
  await assert.rejects(c.specRepoCommit(ENV(),'informationflowgraph',t=>{gh.repo.get('worker/spec/flow.json').sha='moved';return t;},'x'),/changed while saving — reload/);
  const n=gh.calls.length,u=await c.specRepoCommit(ENV(),'informationflowgraph',()=>null,'x');assert.equal(u.unchanged,true);assert.equal(gh.calls.filter(x=>x.method==='PUT').length,1);assert.equal(gh.calls.length,n+1);
  await assert.rejects(c.specRepoCommit({TRADES:kv()},'informationflowgraph',t=>t,'x'),/GITHUB_TOKEN not set/);
  await assert.rejects(c.specRepoCommit(ENV(),'currentmethods',t=>t,'x'),/not a spec table/);
});
test('saves wait for a design build that is running and recent (the cron flyout rule)',async()=>{
  const c=load(github(files())),now=Date.now();
  assert.equal(await c.designBuildRunning(ENV(kv({'design:job:abc':{status:'running',at:now-60000}}))),'abc');
  assert.equal(await c.designBuildRunning(ENV(kv({'design:job:abc':{status:'running',at:new Date(now-60000).toISOString()}}))),'abc');
  assert.equal(await c.designBuildRunning(ENV(kv({'design:job:abc':{status:'running',at:now-31*60000}}))),null);
  assert.equal(await c.designBuildRunning(ENV(kv({'design:job:abc':{status:'done',at:now}}))),null);
  assert.equal(await c.designBuildRunning(ENV(kv())),null);
});
test('asset types come from the deployed copy; only a miss consults the repo copy',async()=>{
  const gh=github(files()),c=load(gh),deployed=await c.assetFlowTypes(ENV(),[]);
  assert.ok(deployed.length>10);assert.equal(gh.calls.length,0);
  assert.ok((await c.assetFlowTypes(ENV(),[deployed[0].toUpperCase()])).includes(deployed[0]));assert.equal(gh.calls.length,0);
  const t=JSON.parse(FILES.asset);t.rows.push({id:'nnew',cells:{kind:'node',label:'Brand New Type',role:'Free Published Asset',interview:'None',x:'1',y:'1'}});t.at=Date.now();
  gh.repo.get('worker/spec/asset-flow.json').text=JSON.stringify(t);
  assert.ok((await c.assetFlowTypes(ENV(),['brand new type'])).includes('Brand New Type'));assert.equal(gh.calls.length,1);
});
test('GET /spec reports the sha256 of each bundled file',async()=>{
  const m=await load(github(files())).specManifest(),h=t=>createHash('sha256').update(t,'utf8').digest('hex');
  assert.equal(m.files['flow.md'].sha256,h(FILES.md));assert.equal(m.files['flow.json'].sha256,h(FILES.flow));assert.equal(m.files['asset-flow.json'].sha256,h(FILES.asset));
  assert.equal(m.files['flow.json'].savedAt,new Date(JSON.parse(FILES.flow).at).toISOString());assert.equal(m.files['flow.md'].bytes,Buffer.byteLength(FILES.md));
  assert.match(src,/url\.pathname === "\/spec"\) return new Response\(JSON\.stringify\(await specManifest\(\)\)/);
});
test('the Contract excerpt for prompts is verbatim flow.md: the precedence rule and every stage with what it sets, no tags',()=>{
  const t=load(github(files())).specFlowExcerpt();
  assert.match(t,/^INFORMATION FLOW CONTRACT/);assert.match(t,/Precedence Rule — Research runs in a cascade/);
  assert.equal((t.match(/^Stage \d/gm)||[]).length,8);assert.equal((t.match(/^Sets: /gm)||[]).length,8);
  assert.doesNotMatch(t,/<\/?[a-z][^>]*>/i);assert.ok(t.length<6000,'excerpt grew to '+t.length+' characters');
  for(const line of t.split('\n').filter(l=>/^Sets: /.test(l)))assert.ok(FILES.md.replace(/<[^>]+>/g,'').includes(line),line);
  assert.match(src,/async function getInformationFlowContext\(env\) \{\n  return specFlowExcerpt\(\);\n\}/);
  assert.doesNotMatch(src,/infoflow:context:v1|INFO_FLOW_KV_KEY|INFO_FLOW_FALLBACK/);
});
test('no worker code reads the retired KV authority keys',()=>{
  for(const f of ['worker/worker.js',...fs.readdirSync('worker').filter(f=>f.endsWith('.mjs')).map(f=>'worker/'+f)])
    assert.doesNotMatch(fs.readFileSync(f,'utf8'),/infoflow:table:informationflowgraph|infoflow:table:assetflowgraph|infoflow:context:v1/,f);
});
test('an importer-approved new type is committed to the Asset Flow (additive, still valid) and waits for a design build',async()=>{
  const gh=github(files()),trades=kv({'infoflow:table:currentmethods':{columns:[{id:'cwcontract01',name:'Contract'}],rows:[],at:1}}),c=load(gh,IMP_BLOCK);
  const P={type:'Quote Pair',newType:{label:'Quote Pair',parentType:'Single Post',purpose:'Two short quotes, one idea',contract:[{name:'Body',rule:'≤ 200 characters'}]}};
  trades.map.set('design:job:cid1',JSON.stringify({status:'running',at:Date.now()}));
  await assert.rejects(c.impCreateType(ENV(trades),P),/design build is running \(campaign cid1\)/);assert.equal(gh.calls.filter(x=>x.method==='PUT').length,0);
  trades.map.delete('design:job:cid1');
  assert.equal(await c.impCreateType(ENV(trades),P),'Quote Pair');
  const put=gh.calls.find(x=>x.method==='PUT');assert.match(put.body.message,/add type "Quote Pair"/);
  const after=JSON.parse(gh.repo.get('worker/spec/asset-flow.json').text),before=JSON.parse(FILES.asset);
  assert.equal(after.rows.length,before.rows.length+2);assert.deepEqual(after.rows.slice(0,before.rows.length),before.rows);
  const node=after.rows.find(r=>r.cells.kind==='node'&&r.cells.label==='Quote Pair');assert.ok(node);
  assert.ok(after.rows.some(r=>r.cells.kind==='edge'&&r.cells.target===node.id&&r.cells.source==='nwriterbrief20261125'));
  const known=JSON.parse(fs.readFileSync('tests/fixtures/spec/asset-flow-known-problems.json','utf8')).problems;
  assert.deepEqual(validate(unpack(after)).filter(p=>!known.includes(p)),[]);
  assert.ok(JSON.parse(trades.map.get('infoflow:table:currentmethods')).rows.some(r=>r.cells.cname01==='Quote Pair'));
  const puts=gh.calls.filter(x=>x.method==='PUT').length;assert.equal(await c.impCreateType(ENV(trades),P),'Quote Pair');assert.equal(gh.calls.filter(x=>x.method==='PUT').length,puts);   // already there: no second commit
});
