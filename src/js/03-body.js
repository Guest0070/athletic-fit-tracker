// ---------- Body info ----------
// Bands: under 18.5 is underweight. 23 and 27.5 are the WHO expert consultation's lower action points for Asian adults (Lancet 2004).
// A machine's BMI is used as it is until the weight changes; after that it is worked out from height again.
const machine=()=>{const s=S.set.scan;return s?.bmi&&Math.abs(s.bw-S.set.bw)<.05?s.bmi:null};
const bmi=()=>machine()??(S.set.h?S.set.bw/(S.set.h/100)**2:null);
const daysAgo=d=>dayNo(ymd())-dayNo(d);
// Body fat from a scan counts for 90 days. High is 25% for men and 32% for women (American Council on Exercise chart).
const fatPct=()=>{const s=S.set.scan;return s?.bf&&s.d&&daysAgo(s.d)<=90&&S.set.ag!==0?s.bf:null};
const fatHigh=()=>{const f=fatPct();return!f||!S.set.sx?null:f>=(S.set.sx===2?32:25)};
const fatLow=()=>{const f=fatPct();return!!f&&!!S.set.sx&&f<(S.set.sx===2?14:6)};
const waist=()=>{const d=Object.keys(S.body).filter(x=>S.body[x].cm).sort().pop();return d?S.body[d].cm:null};
const BANDS={lo:'Underweight',ok:'Healthy range',mid:'Above the healthy range',hi:'Well above the healthy range'};
const rawBand=()=>{const b=bmi();return!b||S.set.ag===0?null:b<18.5?'lo':b<23?'ok':b<27.5?'mid':'hi'};
// What the plan goes by: a scan can show that extra weight is muscle, or that a healthy weight hides more fat.
const band=()=>{const b=rawBand(),f=fatHigh();return f===false&&(b==='mid'||b==='hi')?'ok':f&&b==='ok'?'mid':b};
const easyJoints=()=>band()==='hi'||S.set.ag===2;
const noCut=()=>band()==='lo'||fatLow()||S.set.ag===0;
const goal=()=>noCut()&&S.set.goal==='fat'?'ath':GOALS[S.set.goal]?S.set.goal:'ath';
const advise=()=>{const b=band(),w=waist();return b==='lo'?'mus':b==='hi'||b==='mid'&&(w&&S.set.h&&w/S.set.h>=.5||rawBand()==='mid'&&fatHigh())?'fat':S.set.ag===2?'fit':'ath'};
// Gentler choices for heavier or older bodies. Everything can still be swapped back.
const GENTLE={jack:'legsw',hiit:'bike',bulgar:'goblet',lunge:'goblet',wlunge:'wsquat',hang:'revcr',pullup:'pulldown',wpush:'catcow'};
// Sore or injured areas: the closest exercises that load them less, best choice first.
const NEEDS={knee:['Knees',{squat:'thrust bridge',goblet:'bridge thrust abduct adduct',bulgar:'thrust bridge abduct',lunge:'thrust bridge abduct adduct',legpress:'thrust bridge abduct adduct',legext:'sitcurl lcurl abduct',wsquat:'wbridge legsw catcow',wlunge:'catcow',jack:'legsw',hiit:'bike'}],
back:['Lower back',{dead:'thrust legpress',rdl:'sitcurl lcurl thrust',dbrdl:'sitcurl bridge',row:'csrow wpull',squat:'legpress goblet',hyper:'csrow wpull',farmer:'dhang',ohp:'dbohp macohp',decl:'bug revcr',lraise:'bug revcr',hang:'bug revcr',crunchc:'bug revcr'}],
shoulder:['Shoulders',{bench:'cpress dbbench',ibench:'cpress dbbench',incline:'cpress dbbench',ohp:'clateral facepull',dbohp:'clateral facepull',arnold:'clateral facepull',macohp:'clateral facepull',wpull:'cpull crow',pullup:'cpull crow',pulldown:'cpull crow',ohext:'pushdown kick',lhfly:'pushup',fly:'pushup',hang:'revcr bug',wpush:'catcow'}]};
// How today feels. An answer in the app wins; otherwise a connected band can say so.
let bandSays=()=>'';
const feel=()=>S.set.feel?.d===ymd()?S.set.feel.v:null;
const tired=()=>feel()?feel()!=='good':!!bandSays();
const isToday=d=>+d===new Date().getDay();
// Weight used for first suggestions: extra body fat shouldn't make the bar heavier.
const liftBw=()=>S.set.h&&fatHigh()!==false?Math.min(S.set.bw,23*(S.set.h/100)**2):S.set.bw;
const sexX=e=>S.set.sx!==2?1:['squat','hinge','glute','single','quad','ham','calf','add'].includes(e.g)?.7:.55;
const cardioMin=n=>{const b=band(),g=goal();return b==='lo'?Math.max(5,Math.round(n/2)):b==='mid'&&['ath','fat','fit'].includes(g)?n+5:n};
let PLAN={},DEMO={},BASE=20,planKey='';
// Rebuilds the week from the goal and body info. Runs before every screen is drawn.
function applyPlan(){const G0=GOALS[goal()],soft=easyJoints(),need=S.set.need||[],key=JSON.stringify([goal(),soft,band(),S.set.lv,need]);if(key===planKey)return;planKey=key;BASE=G0.base;PLAN={};DEMO={};
 for(const[d,a]of Object.entries(G0.d)){const seen=new Set(),fix=(t,sep)=>t.split('|').map(q=>{let[k,...r]=q.split(' ');const was=k,has=x=>seen.has(x)||t.split('|').some(z=>k0(z)===x);
   for(const n of need){const to=NEEDS[n]?.[1][k];if(!to)continue;const x=to.split(' ').find(x=>!has(x)&&!need.some(m=>NEEDS[m][1][x]));if(x)k=x}
   if(k!==was&&sep!=='c'&&+r[2]<=8&&r.length===3)r=[Math.min(4,+r[0]),8,12];if(soft&&GENTLE[k]&&!has(GENTLE[k]))k=GENTLE[k];
   else if(k==='pullup'&&S.set.lv===0)k='pulldown';seen.add(k);
   if(EX[k].k==='min'&&sep==='c')r=[r[0],...[1,2].map(()=>cardioMin(k==='bike'&&was==='hiit'?15:+r[1]))];
   // New lifters practise the big lifts with moderate weight before going really heavy.
   if(r[1]==='3'&&r[2]==='5'&&S.set.lv===0)r=[Math.min(4,+r[0]),5,8];return[k,...r].join(' ')}).join('|');
  if(k0(a[3])==='hiit'&&band()==='mid'&&!need.includes('knee')&&!soft)PLAN[d]=[a[0],fix(a[1]),fix(a[2]),a[3],fix(a[4]),a[5]];else PLAN[d]=[a[0],fix(a[1]),fix(a[2]),fix(a[3],'c'),fix(a[4]),a[5]];
  if(band()==='lo'&&k0(PLAN[d][3])==='hiit')PLAN[d][3]='bike 1 9 9';DEMO[d]=k0(PLAN[d][1])}}
const k0=t=>t.split(' ')[0];
const goalOf=i=>{i=+i;return i>=300?'fit':i>=100?GK[Math.floor(i%100/10)]:i>=20?GK[Math.floor(i/20)-1]:'ath'};
const dayName=id=>{const i=Object.keys(S.ses[id]?.ex||{})[0];return i==null?null:GOALS[goalOf(i)]?.d[id.slice(11)]?.[0]};
const extra=i=>+i>=100&&+i<300;
const slots=d=>{const p=PLAN[d],x=GK.indexOf(goal())*10;return p?[...p[4].split('|').map((q,i)=>{const[k,n,x2]=q.split(' ');return{k,n:+n,lo:+x2,hi:+x2,g:'w',i:100+x+i}}),...lifts(d),...p[5].split(' ').map((k,i)=>({k,n:2,lo:30,hi:30,g:'s',i:200+x+i}))]:[]};
const dayNo=x=>{const[y,m,d]=x.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
// Easy start: fewer sets for three weeks, counted from the first logged lift.
const week=()=>{const a=Object.keys(S.ses).filter(i=>Object.entries(S.ses[i].ex).some(([n,x])=>!extra(n)&&x.s.some(q=>q.d))).sort()[0];return a?Math.max(1,Math.floor((dayNo(ymd())-dayNo(a.slice(0,10)))/7)+1):1};
const cap=()=>!S.set.back?9:[2,3,3][week()-1]||9;
const lifts=d=>PLAN[d]?PLAN[d].slice(1,4).flatMap((t,g)=>t.split('|').map(q=>{const[k,n,lo,hi]=q.split(' ');return{k,n:g<2?Math.min(+n,cap()):+n,lo:+lo,hi:+hi,g}})).map((s,i)=>({...s,i:BASE+i})).map(s=>{
 // Tired days: one set less on lifts and abs, and steady cycling instead of sprints.
 if(!isToday(d)||!tired()||S.ses[ymd()+'-'+d]?.ex[s.i]?.s.some(q=>q.d))return s;return s.g<2?{...s,n:Math.min(s.n,Math.max(2,s.n-1))}:s.k==='hiit'?{...s,k:'bike',lo:15,hi:15}:s}):[];
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

