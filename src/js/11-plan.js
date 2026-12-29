// ---------- Goal and body info ----------
const feet=c=>{const i=Math.round(c/2.54);return Math.floor(i/12)+'′'+i%12+'″'};
const bodyLine=()=>S.set.h?`${S.set.bw} kg, ${S.set.h} cm (${feet(S.set.h)}), BMI ${bmi().toFixed(1)}${machine()?' from a machine':''}${fatPct()?`, body fat ${fatPct()}%`:''}`:`${S.set.bw} kg. Add your height to see your BMI.`;
// Reads 165, 165 cm, 5'5", 5 5, 5.5 and 5ft 11.
const readH=t=>{t=t.trim().toLowerCase();let m=/^(\d{3}(?:\.\d+)?)\s*(cm)?$/.exec(t);if(m)return+m[1]>=120&&+m[1]<=230?Math.round(+m[1]):null;m=/^([4-7])(?:\s*(?:ft|feet|foot|['’′.,\s])\s*(\d{1,2})?)?\s*(?:in|inches|["”″]|'')?$/.exec(t);if(!m||+(m[2]||0)>11)return null;const c=Math.round((+m[1]*12+ +(m[2]||0))*2.54);return c>=120&&c<=230?c:null};
let draft=null;
const SCANF=[['bmi','BMI'],['bf','Body fat, %'],['mm','Muscle mass, kg']];
// Reads one machine value, and says what is wrong if it can't be right.
const scanBad=(k,v)=>v.trim()&&lim(k,v)==null?`${{bmi:'BMI should be between 10 and 60.',bf:'Body fat should be between 3 and 70%.',mm:'Muscle mass should be between 5 and 100 kg.'}[k]}`:'';
const pick1=(id,l,o,v)=>`<label>${l}<select id="${id}">${o.map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
const TELL={lo:'Your plan keeps cardio short and leans toward gaining muscle. If you’ve lost weight without trying, see a doctor.',ok:'Pick whichever goal you like. No body-size changes needed.',mid:'BMI can’t tell muscle from fat, so check your waist too. Aim for less than half your height.',hi:'Your plan uses moves that are easier on the joints, like steady cycling instead of sprints. Check with a doctor before you start if you have any health problems.'};
// Runs a calculation as if the unsaved answers were saved.
// With a machine BMI and a weight, a missing height can be worked out.
const fillH=s=>{if(!s.h&&s.scan?.bmi&&s.bw){const c=Math.round(Math.sqrt(s.bw/s.scan.bmi)*100);if(c>=120&&c<=230)s.h=c}return s};
const withDraft=f=>{const o=S.set;S.set=fillH({...o,...draft});try{return f()}finally{S.set=o}};
const offBy=()=>{const m=machine(),c=draft?.h&&S.set.bw/(draft.h/100)**2;return m&&c&&Math.abs(m-c)>1.5?`<p>Your height and weight give ${c.toFixed(1)}, not ${m}. Check the reading and your height.</p>`:''};
const bodyCard=()=>withDraft(()=>{const b=bmi(),z=rawBand(),p=band(),f=fatPct(),w=waist();if(!b)return'<p class="soft">Add your height and weight to see your BMI.</p>';
 const x=Math.max(0,Math.min(100,(b-15)/20*100));
 return`<div class="bmi"><strong>${b.toFixed(1)}</strong><span><b>${z?BANDS[z]:'Your BMI'}</b><span class="soft small">${machine()?'From your machine, ':''}${S.set.h?`${S.set.h} cm (${feet(S.set.h)}), `:''}${S.set.bw} kg</span></span></div>${z?`<div class="scale" aria-hidden="true"><i style="flex:3.5"></i><i style="flex:4.5"></i><i style="flex:4.5"></i><i style="flex:7.5"></i><u style="left:${x}%"></u></div><p>${f&&fatLow()?`Body fat of ${f}% is very low, so Lose fat is off. Check with a doctor if you didn’t aim for this.`:z!==p?p==='ok'?`Your body fat is ${f}%, so the extra weight looks like muscle. The plan treats you as being in the healthy range.`:`Your weight is healthy, but ${f}% body fat is on the high side. The plan adds a little cardio.`:z==='mid'&&fatHigh()?`At ${f}% body fat, losing some fat would help. Keep lifting so you hold on to muscle.`:TELL[z]}</p>${f&&!S.set.sx?'<p>Pick Male or Female above so the plan can use your body fat reading.</p>':''}${offBy()}${S.set.ag===2&&z!=='hi'?'<p>At 65 or over, your plan also uses moves that are easier on the joints. Check with a doctor before you start.</p>':''}${w&&S.set.h?`<p class="soft">Waist: ${w} cm, ${w/S.set.h<.5?'under':'over'} half your height.</p>`:''}<p class="soft small">Bands are the ones suggested for Asian adults: 18.5, 23 and 27.5. The general limits are 18.5, 25 and 30.</p>`:'<p class="soft">Adult BMI ranges don’t apply under 18, so the plan doesn’t use yours. Train with a coach or trainer nearby.</p>'}`});
const goalCards=()=>withDraft(()=>{const a=advise();return GK.map(k=>{const g=GOALS[k],off=k==='fat'&&noCut();return`<button class="goal" data-goal="${k}" aria-pressed="${draft.goal===k}" ${off?'disabled':''}>${pic(g.p)}<span><b>${g.n}</b>${k===a?'<em>Suggested for you</em>':''}<span>${off?S.set.ag===0?'Not offered under 18':withDraft(fatLow)?'Not offered with body fat this low':'Not offered while you’re underweight':g.t}</span><span>${Object.keys(g.d).length} days a week</span></span><span class="dot">${CHECK}</span></button>`}).join('')});
function plan(){draft??={goal:S.set.goal,h:S.set.h,bw:S.set.bw,sx:S.set.sx,ag:S.set.ag,need:[...S.set.need],scan:S.set.scan&&{...S.set.scan,bmi:machine()},xp:S.set.lv||(S.set.back?0:-1)};
 return`<div class="head"><button class="ib" data-plan="close" aria-label="Close without saving"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h1 style="flex:1">Your plan</h1></div>
 <div class="cols"><div><div class="card"><h2>About you</h2><div class="f"><label>Height<input id="ph" autocomplete="off" placeholder="165 or 5'5&quot;" value="${draft.h?draft.h+' cm':''}"></label><label>Weight, kg<input id="pw" inputmode="decimal" autocomplete="off" value="${draft.bw}"></label>${pick1('pa','Age',[[0,'Under 18'],[1,'18 to 64'],[2,'65 or over']],draft.ag)}${pick1('ps','Sex',[[0,'Skip'],[1,'Male'],[2,'Female']],draft.sx)}</div><div class="f" style="grid-template-columns:1fr">${pick1('px','Lifting experience',[[0,'New, or back after a break'],[-1,'Under 6 months, training now'],[1,'6–18 months'],[2,'Over 18 months']],draft.xp)}</div><details class="scan" id="sd" ${draft.scan?'open':''} ${draft.ag===0?'hidden':''}><summary>Add a machine reading</summary><p class="soft">From a body composition scale or gym scan. Fill in whatever it shows. Your machine’s BMI replaces the calculated one.</p><div class="f">${SCANF.map(([k,l])=>`<label>${l}<input data-scan="${k}" inputmode="decimal" autocomplete="off" value="${draft.scan?.[k]??''}"></label>`).join('')}</div></details><p class="lbl">Go easy on</p><div class="needs">${Object.entries(NEEDS).map(([k,n])=>`<button data-need="${k}" aria-pressed="${draft.need.includes(k)}">${n[0]}</button>`).join('')}</div><p class="soft" id="pd">${needText()}</p></div>
 <div class="card" id="pb" aria-live="polite">${bodyCard()}</div></div><div><h2 style="margin-top:26px">Pick a goal</h2><div id="pg">${goalCards()}</div><p role="alert" id="pn" class="note"></p><button class="cta" data-plan="save">Use this plan</button><p class="soft small" style="text-align:center;margin-top:12px">Sets you’ve logged and your bests stay as they are.</p></div></div>`}
const needText=()=>draft.need.length?'Moves that load these areas are swapped for gentler ones. If it’s painful or a recent injury, see a physio first.':'Tap an area that’s sore or has been injured. Sex and experience set your starting weights and sets.';
const redraw=()=>{if(withDraft(noCut)&&draft.goal==='fat')draft.goal=null;$('pb').innerHTML=bodyCard();$('pg').innerHTML=goalCards();queue=[...document.querySelectorAll('[data-th]')]};
function savePlan(){const n=$('pn'),bad=draft.ag===0?'':[...document.querySelectorAll('[data-scan]')].map(i=>scanBad(i.dataset.scan,i.value)).find(Boolean);if(bad)return n.textContent=bad;const guess=!draft.h;fillH(draft);if(!draft.h)return n.textContent='Enter your height, like 165 or 5\'5".';if(!draft.bw)return n.textContent='Enter your weight in kg.';if(!draft.goal)return n.textContent='Pick a goal.';
 const{xp,newScan,...d}=draft,changed=d.goal!==S.set.goal,b=xp===0;if(changed)S.set.rest=GOALS[d.goal].rest;Object.assign(S.set,d,{lv:Math.max(0,xp)});if(changed||!b)S.set.back=b;if(newScan&&d.scan){const k=ymd(),{bmi:x,bf,mm}=d.scan,e=S.body[k]||{};S.body[k]={kg:d.bw,cm:e.cm??null,bmi:x??null,bf:newScan.bf?bf:e.bf??null,mm:newScan.mm?mm:e.mm??null,u:0};save('b-'+k)}draft=null;save('set');go({tab:'home',day:new Date().getDay(),open:null})}
const MUS={chest:'Chest',abs:'Abs',back:'Upper back and lats',shoulder:'Shoulders',rear:'Back of the shoulders',bi:'Biceps',tri:'Triceps',quad:'Front of the thighs',ham:'Hamstrings',glute:'Glutes',calf:'Calves',add:'Inner thighs',abd:'Outer hips'};
// What to look for in a mirror or a phone video.
const CHECKS={
bench:'Forearms are vertical when the bar touches your chest|Bar touches around the nipple line, not the neck|Feet stay flat and your hips stay on the bench|Wrists are stacked straight over your elbows',
csrow:'Chest stays on the pad for the whole set|Elbows travel back toward your hips, not out to the sides|Shoulder blades squeeze together at the top|Arms are fully straight at the bottom',
arnold:'Palms face you at the start and forward at the top|Elbows open out to the sides before you press|Lower back stays against the pad|Dumbbells finish over your shoulders',
wpull:'Bar comes to your upper chest, in front of your face|Elbows point down at the bottom|Your torso leans back only slightly and stays there|You feel your lats stretch at the top',
curl:'Elbows stay beside your ribs|Your hips and back don’t swing|Wrists stay straight|Arms are nearly straight at the bottom',
pushdown:'Upper arms don’t move, only your forearms do|Arms are fully straight at the bottom|Shoulders stay down, away from your ears|You lean forward only slightly',
decl:'Lower back stays on the bench|Your ribs move toward your hips|Hands rest lightly and don’t pull your head|You lower slowly instead of dropping',
squat:'Heels stay flat on the floor|Knees point the same way as your toes|Thighs reach about parallel with a flat back|The bar moves straight up and down over mid-foot',
rdl:'Bar brushes your thighs and shins all the way|Knees bend a little, then stay at that angle|Your hips move back, not down|Back stays flat from hips to neck',
lcurl:'Hips stay pressed into the bench|Heels come most of the way to your glutes|The return takes about 2 seconds|Knees line up with the machine’s pivot',
abduct:'Back stays against the pad|You pause with your knees apart|The weights don’t slam between reps',
calf:'Heels drop below the step for a full stretch|You pause for a second at the top|Knees stay almost straight|Weight goes through your big toes, not the outside edge',
plank:'Ears, shoulders, hips and ankles make one line|Elbows are right under your shoulders|Glutes and abs stay tight|Stop when your hips start to sag',
ibench:'Bar touches your upper chest, just below the collarbones|Forearms are vertical at the bottom|Glutes stay on the seat|Feet are flat and wide',
pecdeck:'Handles are level with the middle of your chest|Elbows keep the same slight bend|Shoulder blades stay on the pad|You stop when your hands are level with your chest on the way back',
lhfly:'Hands sweep up in an arc and meet at face height|Elbows stay slightly bent and don’t press|Chest stays up and shoulders stay down|You control the cables on the way back',
clateral:'Arm goes out to the side and slightly forward|You stop at shoulder height|Shoulder doesn’t shrug up|Your body stays still',
ohext:'Elbows point up and stay fairly close to your head|Only your forearms move|Dumbbell goes low behind your head|Ribs stay down and your back doesn’t arch',
lraise:'Lower back stays pressed into the mat|Legs come up until they are nearly vertical|You stop lowering before your back lifts|No swinging',
cpull:'Handle comes to your upper chest|Elbows stay close and point down|Shoulders pull down before your arms bend|Arms go fully straight at the top',
crow:'Torso stays almost upright|Handle reaches your belly button|Elbows brush past your sides|Shoulders reach forward at the start, without rounding your lower back',
hyper:'The pad sits just below your hip bones|Back stays flat the whole way|You stop when your body is one straight line|Glutes squeeze at the top',
facepull:'Elbows finish at shoulder height, out to the sides|Rope splits on either side of your face|Hands end up beside your ears|You don’t lean back to move the weight',
preacher:'The backs of your upper arms stay on the pad|You stop just short of fully straight|Your shoulders don’t roll forward|Wrists stay straight',
hammer:'Thumbs point up the whole time|Elbows stay beside your ribs|No swinging|Both sides move at the same speed',
farmer:'Shoulders stay back and down|You stand tall without leaning|Steps are short and quiet|The dumbbells don’t swing',
splank:'Elbow is right under your shoulder|Hips stay lifted and stacked|Head, hips and feet make one line|Both sides get the same time',
legpress:'Lower back and hips stay on the seat|Knees bend to about 90° and follow your toes|You push through your whole foot|Knees never snap straight',
bulgar:'Most of your weight is on the front foot|You drop straight down, not forward|Front heel stays flat|Your hips face straight ahead',
legext:'Back stays against the pad|Legs reach straight, then pause|You lower for 2–3 seconds|Knees line up with the machine’s pivot',
adduct:'Back stays against the pad|You squeeze and pause with knees together|You open only to a comfortable stretch',
dead:'Bar starts over the middle of your feet|Back is flat before the bar leaves the floor|Hips and shoulders rise together|Bar stays against your legs',
dbbench:'Forearms stay vertical|Elbows sit about 45–60° from your sides|Feet stay flat|Dumbbells don’t crash together at the top',
goblet:'Elbows pass inside your knees|Chest stays tall|Heels stay down|Dumbbell stays close to your chest',
thrust:'Shins are vertical at the top|Shoulders, hips and knees are level at the top|Chin stays tucked|Ribs stay down',
pullup:'You start from straight arms|Chest comes toward the bar|Legs don’t kick|You lower for about 2 seconds'
};
const inEx=()=>ui.tab==='train'&&ui.open!=null&&!!cur();
function render(){applyPlan();const x=inEx(),g=ui.tab==='play'&&G;if(ui.tab==='play'&&!G)ui.tab='train';$('main').innerHTML=g?playView():x?exView():{home,train,progress,guide,setup,plan,film,fin,site:siteView,account:accountView}[ui.tab]();document.querySelector('.dock').hidden=!!g||['account','film','fin','site'].includes(ui.tab);$('main').dataset.t=x?'ex':ui.tab;document.body.classList.toggle('sited',ui.tab==='site');document.body.classList.toggle('filming',ui.tab==='film');$('main').style.paddingBottom=g?'24px':'';if(g)setTimeout(tickG,0);document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===ui.tab));$('nav').hidden=x;$('next').hidden=!x;
 if(x){const l=slots(ui.day),n=l[l.findIndex(s=>s.i===ui.open)+1];$('next').textContent=n?'Next: '+EX[keyOf(n)].n:'Finish session'}
 popped=null;mount();paint();glassUp();try{sessionStorage.setItem('afit-ui',JSON.stringify({...ui,on:ymd()}))}catch{}}
let slow=false,popped=null;
// Redraws the bar as the weight changes.
const reload=w=>{const s=cur(),h=$('load');if(s&&h&&EX[keyOf(s)].x)h.innerHTML=loadPic(EX[keyOf(s)],w)};
const go=o=>{Object.assign(ui,o);if(ui.tab!=='plan')draft=null;if(ui.tab!=='play')G=null;ph=0;clock=0;yawTo=null;if(window.Fig3D)Fig3D.yaw(0);render();scrollTo(0,0)};

