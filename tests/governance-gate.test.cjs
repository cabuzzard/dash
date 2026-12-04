const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{webcrypto,randomBytes}=require('node:crypto');
const src=fs.readFileSync('worker/worker.js','utf8');
function fixture(){
 let now=Date.now();const RealDate=Date;class Clock extends RealDate{static now(){return now;}}
 const ctx=vm.createContext({crypto:webcrypto,TextEncoder,btoa,atob,Date:Clock,Set,JSON,Uint8Array,console});
 vm.runInContext(src.slice(src.indexOf('const GOVERNANCE_TABLES'),src.indexOf('let GOVERNING_FLOW_CACHE')),ctx);
 const map=new Map(),env={HMAC_SECRET:randomBytes(32).toString('hex'),TRADES:{get:async(k,t)=>{const v=map.get(k);return v&&t==='json'?JSON.parse(v):v||null;},put:async(k,v)=>map.set(k,v)}};
 return {ctx,env,map,advance:ms=>now+=ms};
}
test('unset or malformed secret fails closed; rejected code returns no token',async()=>{const {ctx,env}=fixture();assert.equal(await ctx.governanceUnlock(env,'wrong'),null);assert.equal(await ctx.governanceValid(env,'anything'),false);env.GOVERNANCE_CODE_HASH='malformed';assert.equal(await ctx.governanceUnlock(env,'wrong'),null);});
test('correct code unlocks for fifteen minutes; wrong code, signature tampering, expiry and rotation refuse',async()=>{const {ctx,env,advance}=fixture(),code=randomBytes(32).toString('hex');env.GOVERNANCE_CODE_HASH=await ctx.governanceHash(code);assert.equal(await ctx.governanceUnlock(env,'wrong'),null);const r=await ctx.governanceUnlock(env,code);assert.ok(r.unlockToken);assert.equal(await ctx.governanceValid(env,r.unlockToken),true);assert.equal(await ctx.governanceValid(env,r.unlockToken+'x'),false);const old=env.GOVERNANCE_CODE_HASH;env.GOVERNANCE_CODE_HASH=await ctx.governanceHash('rotated');assert.equal(await ctx.governanceValid(env,r.unlockToken),false);env.GOVERNANCE_CODE_HASH=old;advance(15*60*1000);assert.equal(await ctx.governanceValid(env,r.unlockToken),false);});
test('held attempts contain UTF-8 size and hash, never payload; concurrent holds retain every attempt',async()=>{const {ctx,env,map}=fixture(),payload={secretContent:'private ?'};await Promise.all(Array.from({length:4},()=>ctx.governanceHold(env,'infoflow:table:currentmethods',payload)));const log=JSON.parse(map.get('governance:attempts'));assert.equal(log.length,4);assert.equal(log[0].payloadSize,Buffer.byteLength(JSON.stringify(payload)));assert.equal(log[0].payloadHash,await ctx.governanceHash(JSON.stringify(payload)));assert.ok(!map.get('governance:attempts').includes('private'));});
// Since the Dec 3, 2026 cutover the two flow graphs are worker/spec/ files: a save commits to the repo (specRepoCommit,
// mocked here) and never touches KV. The Information Flow graph still needs the governance unlock; a running design build
// blocks spec saves (the commit redeploys the worker); other tables are KV as before.
test('actual save handler: the Graph commits to the repo only when unlocked, spec saves wait for design builds, other tables stay in KV',async()=>{
 const {ctx,env,map}=fixture(),code=randomBytes(32).toString('hex');env.GOVERNANCE_CODE_HASH=await ctx.governanceHash(code);
 const commits=[];let building=null;
 Object.assign(ctx,{verifyToken:async()=>true,json:(data,status=200)=>({data,status}),env,HMAC_SECRET:env.HMAC_SECRET,CPLAN_KEY:'infoflow:table:content-plan-assets',
  SPEC:{informationflowgraph:{path:'worker/spec/flow.json',label:'Information Flow'},assetflowgraph:{path:'worker/spec/asset-flow.json',label:'Asset Flow'}},
  unpackInfoFlow:t=>(t.rows||[]).some(r=>r.cells&&r.cells.kind==='node')?{nodes:[],edges:[]}:null,designBuildRunning:async()=>building,
  specRepoCommit:async(e,name,change,message)=>{const next=change({});commits.push({name,next,message});return {commit:'abc123',path:ctx.SPEC[name].path};}});
 const start=src.indexOf('      if (body.action === "saveInfoFlowTable")'),end=src.indexOf('      if (body.action === "getGoverningFlow")',start);
 vm.runInContext('async function save(body){'+src.slice(start,end)+'}',ctx);
 const graph={columns:[{id:'kind',name:'kind'},{id:'label',name:'label'}],rows:[{id:'n1',cells:{kind:'node',label:'Idea'}}]},table={columns:[{id:'c',name:'Name'}],rows:[{id:'r',cells:{c:'Existing'}}]};
 const refused=await ctx.save({action:'saveInfoFlowTable',name:'informationflowgraph',table:graph});assert.equal(refused.status,403);assert.equal(refused.data.reason,'governance_locked');assert.equal(commits.length,0);
 assert.equal(JSON.parse(map.get('governance:attempts'))[0].tableKey,'worker/spec/flow.json');
 const unlock=await ctx.governanceUnlock(env,code);
 building='cid1';const held=await ctx.save({action:'saveInfoFlowTable',name:'informationflowgraph',table:graph,governanceUnlock:unlock.unlockToken});assert.equal(held.status,409);assert.equal(held.data.reason,'design_build_running');assert.equal(commits.length,0);building=null;
 const ok=await ctx.save({action:'saveInfoFlowTable',name:'informationflowgraph',table:graph,governanceUnlock:unlock.unlockToken});assert.equal(ok.status,200);assert.equal(ok.data.path,'worker/spec/flow.json');assert.equal(ok.data.commit,'abc123');
 assert.equal(commits.length,1);assert.equal(commits[0].next.rows[0].cells.label,'Idea');assert.equal(commits[0].next.at,ok.data.at);assert.match(commits[0].message,/Information Flow tab: save/);
 assert.equal((await ctx.save({action:'saveInfoFlowTable',name:'assetflowgraph',table:graph})).status,200);assert.equal(commits.length,2);   // Asset Flow: dash login only, as before
 assert.equal((await ctx.save({action:'saveInfoFlowTable',name:'assetflowgraph',table})).data.reason,'spec_invalid');assert.equal(commits.length,2);
 ctx.specRepoCommit=async()=>{throw new Error('the repo copy changed while saving — reload the tab and save again');};
 const conflict=await ctx.save({action:'saveInfoFlowTable',name:'assetflowgraph',table:graph});assert.equal(conflict.status,409);assert.match(conflict.data.error,/reload the tab/);
 assert.ok(![...map.keys()].some(k=>/^infoflow:table:(informationflowgraph|assetflowgraph)$/.test(k)));
 assert.equal((await ctx.save({action:'saveInfoFlowTable',name:'test-normal',table})).status,200);assert.equal(JSON.parse(map.get('infoflow:table:test-normal')).rows[0].cells.c,'Existing');
 assert.equal((await ctx.save({action:'saveInfoFlowTable',name:'currentmethods',table})).status,200);   // the worksheet is unlocked permanently
 assert.equal((await ctx.save({action:'saveInfoFlowTable',name:'content-plan-assets',table})).status,409);
 assert.equal(JSON.parse(map.get('governance:attempts')).length,1);
});
test('browser control never persists unlock token; shared call attaches it and handles refusals',()=>{const ui=fs.readFileSync('shared/governance.js','utf8'),html=fs.readFileSync('index.html','utf8');assert.doesNotMatch(ui,/localStorage|sessionStorage/);new vm.Script(ui);assert.match(html,/window\.Governance\?\.attach\(payload\)/);assert.match(ui,/type="password"/);});
