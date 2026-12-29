// The Worker on a throwaway in-memory database, with a pretend Google. Port 8124.
import {DatabaseSync} from 'node:sqlite';import http from 'node:http';import fs from 'node:fs';
process.chdir(import.meta.dirname);fs.mkdirSync('out',{recursive:true});fs.copyFileSync('../worker/worker.js','out/worker.mjs');const w=(await import('./out/worker.mjs')).default;
const d=new DatabaseSync(':memory:');d.exec(fs.readFileSync('../worker/schema.sql','utf8'));
const st=(q,a=[])=>{const nums=/\?1/.test(q);const go=()=>{const s=d.prepare(q);return nums?[s,[Object.fromEntries(a.map((v,i)=>['?'+(i+1),v]))]]:[s,a]};return{bind:(...x)=>st(q,x),run:async()=>{const[s,b]=go();return{meta:{changes:Number(s.run(...b).changes)}}},first:async()=>{const[s,b]=go();return s.get(...b)??null},_:0,all:async()=>{const[s,b]=go();return{results:s.all(...b)}}}};
// mockG
const day=n=>{const d=new Date(Date.now()+n*864e5);return{year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()}};const G={revoked:0,refresh:0,bad:false,calls:[]};const real=fetch;
globalThis.fetch=async(u,o={})=>{u=String(u);const J=(x,s=200)=>new Response(JSON.stringify(x),{status:s});
 if(u.includes('oauth2.googleapis.com/token')){const b=new URLSearchParams(o.body);if(b.get('grant_type')==='refresh_token'){G.refresh++;return G.bad?J({error:'invalid_grant'},400):J({access_token:'AT2',expires_in:3600})}return b.get('code_verifier')&&b.get('code')==='good'?J({access_token:'AT1',refresh_token:'RT-secret',expires_in:G.short?30:3600}):J({error:'x'},400)}
 if(u.includes('/revoke')){G.revoked++;return J({})}
 if(u.includes('health.googleapis.com')){G.calls.push([u,o.body||'']);const t=u.split('dataTypes/')[1].split('/')[0];
  const N=[...Array(14).keys()].map(i=>-i);
  return J(t==='steps'?{rollupDataPoints:N.map(n=>({civilStartTime:{date:day(n)},steps:{countSum:String(8000+n*300)}}))}:t==='active-zone-minutes'?{rollupDataPoints:N.map(n=>({civilStartTime:{date:day(n)},activeZoneMinutes:{sumInFatBurnHeartZone:'10',sumInCardioHeartZone:'5'}}))}:t==='daily-resting-heart-rate'?{dataPoints:N.map(n=>({dailyRestingHeartRate:{date:day(n),beatsPerMinute:n?'60':'67'}}))}:t==='sleep'?{dataPoints:[{sleep:{interval:{civilEndTime:{date:day(0)}},metadata:{mainSleep:true},summary:{minutesAsleep:'322'}}},{sleep:{interval:{civilEndTime:{date:day(0)}},metadata:{nap:true},summary:{minutesAsleep:'40'}}}]}:{dataPoints:[{exercise:{displayName:'Weights<b>',interval:{civilStartTime:{date:day(-1)}},activeDuration:'3120s',metricsSummary:{averageHeartRateBeatsPerMinute:'118',caloriesKcal:312.4}}}]})}
 return real(u,o)};
const env={GOOGLE_ID:process.env.NOFIT?'':'cid',GOOGLE_SECRET:'sec',DB:{prepare:q=>st(q),batch:async l=>{for(const x of l)await x.run()}},PEPPER:'test',ORIGINS:'http://localhost:8123'};
http.createServer(async(q,r)=>{const c=[];for await(const x of q)c.push(x);
 if(q.url.startsWith('/_g')){Object.assign(G,JSON.parse(decodeURIComponent(q.url.slice(4)||'{}')));r.end(JSON.stringify(G));return}
 if(q.url==='/_dump'){r.end(JSON.stringify(['users','sess','docs','tries','fit','fitlink'].map(t=>d.prepare('select * from '+t).all())));return}
 const h={...q.headers,'cf-connecting-ip':q.headers['x-ip']||'1.1.1.1'};const o=await w.fetch(new Request('http://x'+q.url,{method:q.method,headers:h,body:c.length?Buffer.concat(c):undefined}),env);r.writeHead(o.status,Object.fromEntries(o.headers));r.end(Buffer.from(await o.arrayBuffer()))}).listen(8124);
