// ---------- The landing page ----------
let siteBack=false;
const SITE={ex:0,kg:2,goal:'ath',mus:0,at:null,key:'',hero:0,load:.5,yaw:0,turn:0,clock:0,y:-1,grab:null};
const KG=[20,70,110,140,160],TURN=[0,20,-50,-180,-180,-180,30,0],FLAT=['chest','shoulder','bi tri','back','glute ham','calf','quad','abs'];
const ADAPT=[['Your body','Give your height and weight, or a BMI from a body composition machine. It sets your cardio, exercise choices and starting weights.'],['Sore knees, back or shoulders','Mark the area and the moves that load it are swapped for gentler ones.'],['A tired day','Say you’re tired and today is about 10% lighter, with one set less.'],['Your Fitbit','Connect one to your account. A short night or a raised resting heart rate makes that day lighter.']];
const stg=(n,label)=>`<div class="stg" data-stg="${n}" role="img" aria-label="${label}"><canvas class="still" aria-hidden="true"></canvas><svg viewBox="-20 -50 300 255" aria-hidden="true"></svg></div>`;
const picks=(attr,names,on)=>`<ul class="pick">${names.map((n,i)=>`<li><button data-${attr}="${i}" aria-pressed="${i===on}">${n}</button></li>`).join('')}</ul>`;
const exInfo=()=>{const e=EX[MOVES[SITE.ex][0]];return`<p><b>Works:</b> ${e.m.split(' ').map(m=>MN[m]).join(', ')}</p><p><b>First step:</b> ${e.s[0]}</p>`};
const planInfo=()=>{const g=GOALS[SITE.goal],d=Object.keys(g.d);return`<p class="days"><strong>${d.length}</strong> days a week</p><p>${g.t}</p><ul class="tiles">${d.map(k=>`<li><b>${FULL[k]}</b>${g.d[k][0]}</li>`).join('')}</ul>`};
const siteCta=()=>siteBack?'<button class="big" data-acc="in">Sign in</button>':'<button class="big" data-acc="up">Create your account</button>';
function siteView(){SITE.at=null;SITE.key='';
 return`<div class="site"><header class="nv"><b>Athletic fit <span>tracker</span></b><nav aria-label="Sections"><a href="#exercises">Exercises</a><a href="#plates">Plates</a><a href="#plans">Plans</a><a href="#muscles">Muscles</a></nav><button class="${siteBack?'go':''}" data-acc="in">Sign in</button><button class="${siteBack?'':'go'}" data-acc="up">Create account</button></header>
 <section class="sh"><div class="pin"><div class="htx"><h1>Every rep, shown properly.</h1><p>A gym plan built around your goal and body, with a 3D coach for every exercise.</p></div>${stg('hero','3D lifter doing a deadlift')}<div class="hbt">${siteCta()}<button class="big line" data-acc="guest">Try it without one</button></div></div></section>
 <section class="sx" id="exercises" style="--t:var(${MOVES[SITE.ex][2]})"><h2>Pick an exercise</h2>${stg('ex','3D demonstration of the chosen exercise. Drag sideways to turn it.')}<div class="stx">${picks('sx',MOVES.map(m=>EX[m[0]].n),SITE.ex)}<div id="sxi" aria-live="polite">${exInfo()}</div></div></section>
 <section class="sp" id="plates"><h2>We work out the plates for you.</h2>${stg('plates','3D lifter with a loaded barbell')}<div class="stx"><output id="skgv" for="skg">${KG[SITE.kg]} <small>kg</small></output><input type="range" id="skg" min="0" max="4" step="1" value="${SITE.kg}" aria-label="Weight on the bar" aria-valuetext="${KG[SITE.kg]} kg"><div class="ticks" aria-hidden="true">${KG.map(k=>`<span>${k}</span>`).join('')}</div><p>Total weight, with the 20 kg bar.</p></div></section>
 <section class="sg" id="plans"><h2>Pick a goal</h2>${picks('sg',GK.map(k=>GOALS[k].n),GK.indexOf(SITE.goal))}<div id="sgi" aria-live="polite">${planInfo()}</div></section>
 <section class="sm" id="muscles"><h2>See what each lift trains</h2>${stg('muscles','3D body with the chosen muscles lit')}<div class="stx"><p>In the app, muscles light up as you log your sets.</p>${picks('sm',GLOW.map(g=>g[0]),SITE.mus)}</div></section>
 <section class="sa"><h2>It adapts</h2><ul>${ADAPT.map(a=>`<li><b>${a[0]}</b>${a[1]}</li>`).join('')}</ul></section>
 <section class="se"><h2>Your next workout is ready.</h2>${siteCta()}</section>
 <footer><a href="privacy.html">Privacy</a><button data-film="play">Watch the intro</button><p>Muscles from BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution 4.0 International, adapted. Head, hands and skeleton from Microsoft Rocketbox (MIT). three.js (MIT). Mona Sans font (OFL).</p></footer></div>`}
// What a stage shows right now, and the camera that fits it into a box of that shape.
function stShot(n,w,h){const A=w/h,dist=(tall,wide)=>Math.max(tall,wide/A)/.48/(A<1?Math.min(1.5,.62/A):1),o={t:0,side:0,up:0,fov:27,el:.1};
 if(n==='hero'){const s=calm?1:es(cl(SITE.hero/.9));return{...o,id:'dead',p:s,az:lerp(30,62,s)*RD,ty:82,dist:dist(216,202)}}
 if(n==='ex')return{...o,id:MOVES[SITE.ex][0],load:MOVES[SITE.ex][0]==='curl'?.25:.75,fit:1,p:calm?1:(1-Math.cos(SITE.clock/1500*Math.PI))/2,yaw:SITE.yaw};
 if(n==='plates')return{...o,id:'squat',p:0,load:SITE.load,az:62*RD,ty:96,dist:dist(205,200)};
 const m={};GLOW.forEach(([,l],i)=>l.forEach(k=>m[k]=i===SITE.mus?1:0));return{...o,id:'map',p:0,grey:1,floor:0,mus:m,az:90*RD+SITE.turn,ty:92,dist:dist(200,95)}}
const sizeOf=el=>el.clientWidth+'x'+el.clientHeight;
const shoot=el=>{const o=stShot(el.dataset.stg,el.clientWidth,el.clientHeight);o.e=EX[o.id]||{p:'map',m:'',l:'',g:''};Fig3D.film(o,el.clientWidth,el.clientHeight)};
// Leaves a copy of what is on the shared canvas in a stage, so it isn't blank once the canvas moves on.
const keep=el=>{const c=Fig3D.el(),s=el.querySelector('.still');s.width=c.width;s.height=c.height;s.getContext('2d').drawImage(c,0,0);el.classList.add('has');el.dataset.sz=sizeOf(el)};
function siteFrame(dt){const els=[...document.querySelectorAll('.stg')];if(!els.length)return;
 const ease=ms=>calm?1:1-Math.exp(-Math.max(0,dt)/ms),head=0,pin=document.querySelector('.pin'),sec=pin.parentElement,run=sec.offsetHeight-pin.offsetHeight;
 SITE.hero+=((run>0?cl((head-sec.getBoundingClientRect().top)/run):1)-SITE.hero)*ease(90);SITE.load+=(SITE.kg/4-SITE.load)*ease(160);SITE.turn+=(TURN[SITE.mus]*RD-SITE.turn)*ease(170);
 if(Math.abs(SITE.kg/4-SITE.load)<.002)SITE.load=SITE.kg/4;
 {const under=[...document.querySelectorAll('.site>section')].find(x=>x.getBoundingClientRect().bottom>36);document.querySelector('.nv').classList.toggle('dk',!!under?.matches('.sh,.sx,.sp,.sm'))}
 let act=null,best=1e9;const seen=els.filter(el=>{const r=el.getBoundingClientRect(),on=r.bottom>head&&r.top<innerHeight,d=Math.abs((r.top+r.bottom)/2-(innerHeight+head)/2);if(on&&d<best){best=d;act=el}return on});
 if(act?.dataset.stg==='ex'&&!SITE.grab)SITE.clock+=Math.max(0,dt);
 // Without WebGL every stage on screen gets the flat drawing.
 if(!d3){for(const el of seen){const n=el.dataset.stg,o=stShot(n,1,1),e=n==='muscles'?{p:'curl',m:FLAT[SITE.mus],l:''}:EX[o.id],k=n+o.id+o.p.toFixed(2)+SITE.mus,s=el.querySelector('svg');if(s.dataset.k!==k){s.dataset.k=k;s.innerHTML=draw(e,n==='muscles'?0:o.p)}}return}
 const idle=SITE.y===scrollY;SITE.y=scrollY;if(!act)return;
 const cv=Fig3D.el();
 if(act!==SITE.at||cv.parentElement!==act){const old=SITE.at;if(old&&old!==act&&cv.parentElement===old){shoot(old);keep(old);old.classList.remove('live')}act.append(cv);act.classList.add('live','has');SITE.at=act;SITE.key=''}
 // Stages not reached yet get a first picture, one a frame while the page is still.
 const next=idle&&els.find(el=>el!==act&&el.dataset.sz!==sizeOf(el));if(next){shoot(next);keep(next);SITE.key=''}
 const key=JSON.stringify(stShot(act.dataset.stg,act.clientWidth,act.clientHeight))+sizeOf(act);if(key!==SITE.key){SITE.key=key;shoot(act)}}
// A stage that changes while the canvas is elsewhere needs a new picture.
const stale=n=>{const el=document.querySelector(`[data-stg=${n}]`);if(el)el.dataset.sz=''};
const press=(b,i)=>b.closest('.pick').querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));
$('main').addEventListener('click',ev=>{const b=ev.target.closest('.pick button');if(!b)return;const d=b.dataset,i=+(d.sx??d.sg??d.sm);press(b,i);
 if(d.sx){SITE.ex=i;SITE.clock=SITE.yaw=0;$('exercises').style.setProperty('--t',`var(${MOVES[i][2]})`);$('sxi').innerHTML=exInfo();stale('ex')}
 else if(d.sg){SITE.goal=GK[i];$('sgi').innerHTML=planInfo()}
 else if(d.sm){SITE.mus=i;stale('muscles')}});
$('main').addEventListener('input',ev=>{const t=ev.target;if(t.id!=='skg')return;SITE.kg=+t.value;$('skgv').innerHTML=KG[SITE.kg]+' <small>kg</small>';t.setAttribute('aria-valuetext',KG[SITE.kg]+' kg');stale('plates')});
$('main').addEventListener('pointerdown',e=>{const el=e.target.closest('[data-stg=ex]');if(el&&d3){SITE.grab=[e.clientX,SITE.yaw];el.setPointerCapture?.(e.pointerId)}});
$('main').addEventListener('pointermove',e=>{if(SITE.grab)SITE.yaw=SITE.grab[1]-(e.clientX-SITE.grab[0])*.011});
for(const n of['pointerup','pointercancel'])$('main').addEventListener(n,()=>SITE.grab=null);
