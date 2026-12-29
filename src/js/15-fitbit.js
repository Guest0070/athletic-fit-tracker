// ---------- Fitbit ----------
const say2=t=>{const n=$('fnote');if(n)n.textContent=t};
const quiet=()=>!document.activeElement?.matches('input,textarea,select')&&['home','progress','setup'].includes(ui.tab);
async function loadFit(force){const a=ACCT;if(!fit.on||!force&&Date.now()-fit.at<15*60e3)return;fit.at=Date.now();try{const o=await call('POST','/fitbit/data',{day:ymd()});if(ACCT!==a)return;fit.data=o;fit.err=''}catch(e){if(ACCT!==a)return;if(e.status===401)return expired();if(e.status===410)fit.on=false;fit.err=e.message;fit.at=0}if(quiet())render()}
const hm=m=>Math.floor(m/60)+' h '+m%60+' min';
const dayBack=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// Last night's sleep, and a resting heart rate above this person's own normal, can make today's workout lighter.
bandSays=()=>{const f=fit.on&&fit.data;if(!f)return'';const t=ymd(),s=f.sleep[t],r=f.rest[t],b=Object.entries(f.rest).filter(([d])=>d<t).map(x=>x[1]),avg=b.length>4?b.reduce((x,y)=>x+y,0)/b.length:null,low=s&&s<360,up=r&&avg&&r>=avg+5;
 return low||up?`${low?`You slept ${hm(s)}`:''}${low&&up?' and your':up?'Your':''}${up?` resting heart rate is ${Math.round(r-avg)} above your usual`:''}.`:''};
function fitHome(){const f=fit.data;if(!fit.on||!f)return'';const t=ymd(),v=[[f.steps[t]?.toLocaleString('en-IN'),'steps today'],[f.sleep[t]&&hm(f.sleep[t]),'sleep'],[f.rest[t]??Object.entries(f.rest).sort().pop()?.[1],'resting bpm']].filter(x=>x[0]!=null);
 return v.length?`<div class="card"><h2>From your Fitbit</h2><div class="fit">${v.map(x=>`<span><b>${x[0]}</b>${x[1]}</span>`).join('')}</div></div>`:''}
function fitProgress(){const f=fit.data;if(!fit.on||!f)return'';const s=[6,5,4,3,2,1,0].map(dayBack).filter(d=>f.steps[d]!=null),z=[6,5,4,3,2,1,0].reduce((a,n)=>a+(f.zone[dayBack(n)]||0),0),m=Math.max(1,...s.map(d=>f.steps[d]));
 return`<div class="card"><h2>Fitbit, last 7 days</h2>${s.length?s.map(d=>`<div class="bar" style="--c:var(--cyan)"><span>${nice(d)}</span><i style="width:${Math.max(3,f.steps[d]/m*100)}%"></i><b>${f.steps[d].toLocaleString('en-IN')}</b></div>`).join('')+'<p class="soft small">Steps each day</p>':'<p class="soft">No steps yet. Open the Google Health app to sync your band.</p>'}<p>${z} active zone minutes. 150 a week is the usual aim.</p>
 ${f.ex.length?`<h2 style="margin-top:16px">Recorded workouts</h2>${f.ex.slice(0,6).map(e=>`<div class="rec"><span>${e.n.replace(/[<>&"]/g,'')}</span><b>${[e.min+' min',e.hr&&e.hr+' bpm'].filter(Boolean).join(', ')}</b><small>${nice(e.d)}</small></div>`).join('')}`:''}</div>`}
const fitSettings=()=>!ACCT||!fit.ready?'':`<div class="card"><h2>Fitbit</h2>${fit.on?'<p>Connected. Steps, sleep, resting heart rate and workouts show up on Home and Progress.</p><div class="acts"><button class="alt" data-acc="fit-off">Disconnect</button></div>':'<p>Show your steps, sleep, resting heart rate and workouts here, and get a lighter workout after a bad night.</p><p class="soft small">Works with Fitbit Air and other bands in the Google Health app. This app can only read, and your readings aren’t saved on its server. Google will warn that the app isn’t verified, because it’s a personal project. <a href="privacy.html">Privacy</a></p><div class="acts"><button class="alt" data-acc="fit-on">Connect Fitbit</button></div>'}<p role="status" id="fnote" class="note">${fit.err}</p></div>`;
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadFit()});
// Coming back from Google's permission page.
async function fitReturn(){const q=new URLSearchParams(location.search),code=q.get('code'),state=q.get('state');if(!state)return sync();history.replaceState(null,'',location.pathname);
 if(!ACCT){af.note='Sign in here first, then connect Fitbit in Settings.';render();return}
 ui.tab='setup';ui.open=null;await sync();if(!code){fit.err='Fitbit wasn’t connected.';return render()}
 fit.err='Connecting…';render();try{await call('POST','/fitbit/finish',{code,state});fit.on=true;fit.err='';await loadFit(true)}catch(e){fit.err=e.message}render()}

