// ---------- Muscles worked, bests and history ----------
const MN={chest:'Chest',shoulder:'Shoulders',rear:'Rear shoulders',tri:'Triceps',back:'Back',bi:'Biceps',abs:'Abs',quad:'Quads',ham:'Hamstrings',glute:'Glutes',calf:'Calves',add:'Inner thighs',abd:'Outer hips'},TARGET={1:5,7:12,30:45};
const counted=h=>!['cardio','warm','warmc','str'].includes(h.g);
function worked(days){const from=dayNo(ymd())-days+1,o={};for(const h of hits())if(counted(h)&&dayNo(h.id.slice(0,10))>=from)for(const m of EX[h.x.k].m.split(' '))o[m]=(o[m]||0)+h.d.length;return o}
const glow=()=>{const o=worked(span),w={},f=n=>n?Math.min(1,.35+.65*n/TARGET[span]):0;for(const m in o){const v=f(o[m]);for(const t of m==='shoulder'?['delF','delR']:m==='rear'?['delR']:[m])w[t]=Math.max(w[t]||0,v)}return w};
let span=1,recs='best';
function muscles(){const o=Object.entries(worked(span)).sort((a,b)=>b[1]-a[1]);return`<div class="card mus"><h2>Muscles worked</h2><div class="seg2">${[[1,'Today'],[7,'7 days'],[30,'30 days']].map(([n,t])=>`<button data-span="${n}" aria-pressed="${n===span}">${t}</button>`).join('')}</div><div class="bm" id="bm" role="img" aria-label="Front and back body map"></div>${o.length?`<p class="chips">${o.map(([m,n])=>`<span>${MN[m]} <b>${n}</b></span>`).join('')}</p><p class="soft small">Sets logged for each muscle</p>`:'<p class="soft" style="text-align:center">Muscles light up as you log sets</p>'}</div>`}
const beats=(e,a,b)=>e.x?(a.w||0)>(b.w||0)||(a.w||0)===(b.w||0)&&(a.r||0)>(b.r||0):(a.w||0)>(b.w||0)||(a.w||0)===(b.w||0)&&(a.r||0)>(b.r||0);
// Best set ever for an exercise. skip is a set to leave out, so a new set can be compared with what came before it.
function best(k,skip){let b=null;const e=EX[k];for(const h of hits())if(h.x.k===k)for(const q of h.d)if(q!==skip&&(q.r||q.w)&&(!b||beats(e,q,b)))b={w:q.w,r:q.r,on:h.id.slice(0,10)};return b}
const setTxt=(e,q)=>(q.w?q.w+' kg × ':'')+(q.r??0)+(q.w&&unit(e)==='reps'?'':' '+unit(e));
function records(){const h=hits().filter(counted);let o=`<div class="card"><h2>Records</h2><div class="seg2">${[['best','Personal bests'],['hist','History']].map(([k,t])=>`<button data-rec="${k}" aria-pressed="${k===recs}">${t}</button>`).join('')}</div>`;
 if(!h.length)return o+'<p class="soft">Log your first workout and it will show up here.</p></div>';
 if(recs==='best'){const ks=[...new Set(h.map(x=>x.x.k))].map(k=>[k,best(k)]).filter(q=>q[1]).sort((a,b)=>a[1].on<b[1].on?1:-1);return o+ks.map(([k,b])=>`<div class="rec"><span>${EX[k].n}</span><b>${setTxt(EX[k],b)}</b><small>${nice(b.on)}</small></div>`).join('')+'</div>'}
 const by={};for(const x of h){const z=by[x.id]??={n:0,v:0};z.n+=x.d.length;const e=EX[x.x.k],two=e.k==='db'||e.l==='db0'?2:1;if(unit(e)==='reps')z.v+=x.d.reduce((a,q)=>a+(q.w||0)*(q.r||0)*two,0)}
 return o+Object.keys(by).sort().reverse().slice(0,20).map(id=>`<div class="rec"><span>${dayName(id)?dayName(id)+' day':'Workout'}</span><b>${by[id].n} sets${by[id].v?`, ${Math.round(by[id].v).toLocaleString('en-IN')} kg`:''}</b><small>${nice(id.slice(0,10))}</small></div>`).join('')+'<p class="soft small">kg is the total lifted: weight × reps, both hands counted.</p></div>'}
let toastT,undo;
const toast=(t,u)=>{undo=u;$('ttxt').textContent=t;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,6000)};
function stats(){const h=hits(),se=new Set(h.filter(isLift).map(x=>x.id)).size,mi=h.filter(x=>x.g==='cardio').reduce((a,x)=>a+x.d.reduce((b,q)=>b+(q.r||0),0),0),ab=h.filter(x=>x.g==='abs').reduce((a,x)=>a+x.d.length,0);
 return[['Strength','--pink',level(se,[0,5,15,35]),'lifting sessions'],['Cardio','--cyan',level(mi,[0,150,450,1000]),'minutes'],['Core','--sun',level(ab,[0,30,90,200]),'ab sets']].map(([n,c,v,u])=>`<div class="stat"><b>${n}</b><span class="soft" style="grid-column:auto;font-size:14px">Level ${v.l}/4</span><div class="lv" style="--c:var(${c})">${[1,2,3,4].map(k=>`<i style="--w:${k<v.l||v.l===4&&v.p===1?100:k===v.l?Math.round(v.p*100):0}%"></i>`).join('')}</div><span class="soft">${v.l===4?'Top level. Keep it up.':`${v.left} more ${v.left===1?u.replace(/s$/,''):u} to level ${v.l+1}`}</span></div>`).join('')}
const doneDays=()=>{const w=weekStart();return new Set(hits().filter(h=>isLift(h)&&dayNo(h.id.slice(0,10))>=w).map(h=>+h.id.slice(11)))};
const prog=()=>{const l=slots(ui.day),n=l.filter(s=>entry(s).s.every(q=>q.d)).length;return[n,l.length]};
const week7=()=>{const d=doneDays(),t=new Date().getDay();return`<div class="week">${[1,2,3,4,5,6,0].map(k=>`<button data-day="${k}" class="${PLAN[k]?'t':''} ${d.has(k)?'d':''}" aria-pressed="${k===ui.day}" aria-label="${FULL[k]}, ${PLAN[k]?PLAN[k][0]:'rest'}${d.has(k)?', done':''}">${k===t?'Today':DN[k]}<i></i></button>`).join('')}</div>`};
const F3='<div id="f3" class="f3" role="img" aria-label="3D demonstration. Drag sideways to turn it."></div>';
// The big stage: a flat plate colour, the word behind and the 3D lifter in front.
const stage=(k,word,tint,bar='',say=word)=>`<div class="hero" style="--t:${tint};--n:${Math.max(4,word.length)}"><div class="bar0">${bar}</div><h1 class="word" aria-label="${say}">${word}</h1><svg id="fig" data-k="${k}" viewBox="-20 -50 300 255" aria-hidden="true"></svg>${F3}</div>`;
const gearBtn=()=>`<button class="ib" data-tab="setup" aria-label="Settings">${GEAR}</button>`;
