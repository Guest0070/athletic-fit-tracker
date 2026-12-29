// ---------- Accounts (hosted version) ----------
const API='https://athletic-fit-accounts.guest0070.workers.dev';
let fit={ready:false,on:false,data:null,at:0,err:''};
let af={mode:'up',note:'',busy:false,code:'',force:false};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
const call=async(m,p,b,x={})=>{let r;try{r=await fetch(API+p,{method:m,headers:{...(b?{'Content-Type':'application/json'}:{}),...(ACCT?{Authorization:'Bearer '+ACCT.token}:{})},body:b&&JSON.stringify(b),...x})}catch{throw Object.assign(Error('No connection. Check your internet and try again.'),{net:true})}
 const o=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(o.error||'Something went wrong. Try again.'),{status:r.status});return o};
// The password never leaves the phone: only this slow one-way result is sent.
const stretch=async(name,pw)=>{const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw.normalize('NFKC')),'PBKDF2',false,['deriveBits']);
 return[...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('athletic-fit|1|'+name),iterations:600000},k,256))].map(x=>x.toString(16).padStart(2,'0')).join('')};
function useAccount(a,start){fit={ready:fit.ready,on:false,data:null,at:0};clearTimeout(tm);dirty.clear();store=null;end=0;ACCT=a;ls('afit-acct',a&&JSON.stringify(a));KEY=keyFor(a);let o=start||{};if(!start)try{o=JSON.parse(ls(KEY))||{}}catch{}
 S=clean(o);for(const g of['ses','body'])for(const k in S[g])if(start)dirty.add(g[0]+'-'+k);if(start)dirty.add('set');local();msg='Saved in this browser';ui.day=new Date().getDay();ui.open=null}
const putDoc=id=>({set:async d=>{try{await call('PUT','/data',{id,doc:d},{keepalive:true})}catch(e){if(e.status===401)expired();throw e}}});
function expired(){if(!ACCT)return;store=null;af={mode:'in',note:'You were signed out. Sign in again to keep syncing. Your sets are still on this phone.',name:ACCT.name};go({tab:'account',open:null})}
async function sync(){const a=ACCT;if(!a)return;try{const o=await call('GET','/data');if(ACCT!==a)return;const r={set:{u:0},ses:{},body:{}};for(const[k,x]of Object.entries(o.docs)){if(k==='set')r.set=x;else r[k[0]==='s'?'ses':'body'][k.slice(2)]=x}
  const u=+r.set.u||0,z=clean(r);z.set.u=u;mergeIn(z);store={doc:putDoc};fit.ready=!!o.fit?.ready;fit.on=!!o.fit?.on;if(fit.on)loadFit();msg='Saved to your account';local();if(!document.activeElement?.matches('input,textarea,select')&&!['play','account','plan','film','fin'].includes(ui.tab))render();await flush()}
 catch(e){if(e.status===401)expired();else if(ACCT===a){msg='Saved on this phone. It will sync when you’re online';const m=$('msg');if(m)m.textContent=msg}}}
addEventListener('online',()=>store?flush():sync());
document.addEventListener('visibilitychange',()=>{if(!ACCT)return;if(document.hidden){clearTimeout(tm);flush()}else if(!G)sync()});
const fld=(id,l,x)=>`<label for="${id}">${l}</label><input id="${id}" ${x} required>`;
function accountView(){const m=af.mode;
 if(m==='code')return`<div class="acct"><h1 class="plain">Save your recovery code</h1><p class="soft">If you forget your password, this code is the only way back in. Take a screenshot or paste it into your notes.</p><p class="rcode" id="rc">${af.code.match(/.{5}/g).join('-')}</p><button class="alt" data-acc="copy">Copy code</button><p role="status" id="anote" class="note"></p><button class="cta" data-acc="saved">I’ve saved it</button></div>`;
 const up=m==='up',re=m==='re';
 const home='<button data-acc="site">Athletic fit tracker</button>';
 return`<header class="ahd">${home}</header><div class="acct split">${stage('jack','Athletic','var(--yel)',home,'Athletic fit tracker')}<div class="side"><h2 class="ttl">${up?'Create your account':re?'Reset your password':'Welcome back'}</h2><p class="soft">${up?'Your sets, weights and progress, on any phone.':re?'Use the recovery code you saved when you signed up.':'Sign in to pick up where you left off.'}</p>
 <form id="af" novalidate>${fld('au','Username',`autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20" value="${/^[a-z0-9_.]*$/.test(af.name||'')?af.name||'':''}"`)}${re?fld('ac','Recovery code','autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="30"'):''}${fld('ap',re?'New password':'Password',`type="password" autocomplete="${up||re?'new-password':'current-password'}" maxlength="200"`)}${up||re?'<p class="soft small">At least 8 characters.</p>':''}
 <p role="alert" id="anote" class="note">${af.note||''}</p><button class="cta" id="ago">${up?'Create account':re?'Reset password':'Sign in'}</button></form>
 <div class="links">${up?'<button data-acc="in">I already have an account</button>':'<button data-acc="up">Create an account</button>'}${m==='in'?'<button data-acc="re">Forgot password</button>':re?'<button data-acc="in">Back to sign in</button>':''}${ACCT?'':'<button data-acc="guest">Use without an account</button>'}<button data-film="play">Watch the intro</button></div>
 <p class="soft small">Your username, workouts, weight and waist are stored in a private database. Whoever runs this app could see them, but not your password. <a href="privacy.html">Privacy</a></p></div></div>`}
const accountCard=()=>`<div class="card"><h2>Account</h2>${ACCT?`<p>Signed in as <b>${ACCT.name}</b></p><div class="acts"><button class="alt" data-acc="out">Sign out</button><button class="alt" data-acc="del">Delete account</button></div><form id="adel" hidden><p style="margin:14px 0 8px">This erases your account and every workout in it. It can’t be undone.</p>${fld('dp','Password','type="password" autocomplete="current-password"')}<button class="alt" style="margin-top:10px">Delete everything</button></form>`:'<p class="soft">You’re using the app without an account, so your log lives only in this browser.</p><div class="acts"><button class="alt" data-acc="up">Create account</button><button class="alt" data-acc="in">Sign in</button></div>'}<p role="status" id="anote" class="note"></p></div>`;
const say=t=>{const n=$('anote');if(n)n.textContent=t};
$('main').addEventListener('submit',async ev=>{ev.preventDefault();if(af.busy)return;const f=ev.target;
 if(f.id==='adel'){af.busy=true;say('Deleting…');try{const a=ACCT;await call('POST','/delete',{key:await stretch(a.name,$('dp').value)});ls(keyFor(a),null);useAccount(null,null);ls('afit-guest',null);af={mode:'up',note:'Your account was deleted.'};go({tab:'account'})}catch(e){say(e.message)}af.busy=false;return}
 if(f.id!=='af')return;const m=af.mode,name=$('au').value.trim().toLowerCase(),pw=$('ap').value,code=$('ac')?.value.toUpperCase().replace(/[^A-Z2-7]/g,'');
 if(!/^[a-z0-9_.]{3,20}$/.test(name))return say('Use 3–20 letters, numbers, dots or underscores for the username.');
 if(!pw||m!=='in'&&pw.length<8)return say(m==='in'?'Enter your password.':'Use at least 8 characters for the password.');
 if(m!=='in'&&pw.toLowerCase()===name)return say('Pick a password that isn’t your username.');
 if(m==='re'&&code.length!==20)return say('The recovery code has 20 letters and numbers.');
 af.busy=true;af.name=name;$('ago').disabled=true;say('One moment…');
 try{const o=await call('POST',{up:'/signup',in:'/login',re:'/reset'}[m],{name,key:await stretch(name,pw),code});
  // A new account takes along whatever was logged here without one. Signing in never mixes the two.
  const guest=m==='up'&&!ACCT&&Object.keys(S.ses).length+Object.keys(S.body).length?plain(S):null;
  if(m==='up'&&!ACCT)ls(KEY,null);useAccount({id:o.id,name:o.name,token:o.token},guest);ls('afit-guest',null);sync();
  if(o.code){af={mode:'code',code:o.code,first:m==='up'};go({tab:'account'})}else{af={mode:'in'};go({tab:'home'})}}
 catch(e){say(e.message);const b=$('ago');if(b)b.disabled=false}af.busy=false});
$('main').addEventListener('click',async ev=>{const d=ev.target.closest('[data-acc]')?.dataset.acc;if(!d)return;
 if(d==='copy'){try{await navigator.clipboard.writeText($('rc').textContent);say('Copied. Paste it somewhere safe.')}catch{say('Couldn’t copy. Take a screenshot instead.')}}
 else if(d==='saved'){const f=af.first;af={mode:'in'};go({tab:f?'plan':'home'})}
 else if(d==='site')go({tab:filmTo(),open:null});
 else if(d==='guest'){ls('afit-guest','1');go({tab:'home'})}
 else if(d==='fit-on'){say2('Opening Google…');try{location.href=(await call('POST','/fitbit/start',{})).url}catch(e){say2(e.message)}}
 else if(d==='fit-off'){say2('Disconnecting…');try{await call('POST','/fitbit/off',{});fit.on=false;fit.data=null;render()}catch(e){say2(e.message)}}
 else if(d==='del'){$('adel').hidden=false;$('dp').focus()}
 else if(d==='out'){if(af.busy)return;af.busy=true;say('Saving…');clearTimeout(tm);await flush();if((dirty.size||!store)&&!af.force){af.force=true;af.busy=false;return say('Some sets may not be saved to your account yet. Connect to the internet first, or tap Sign out again to lose them.')}
  const a=ACCT;await call('POST','/logout').catch(()=>{});ls(keyFor(a),null);useAccount(null,null);af={mode:'in'};go({tab:'account'})}
 else{af={mode:d,name:af.name};go({tab:'account',open:null})}});

