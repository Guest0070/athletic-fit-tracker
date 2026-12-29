// ---------- Events ----------
const cur=()=>slots(ui.day).find(s=>s.i===ui.open);
const mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
$('nav').onclick=e=>{const b=e.target.closest('button');if(b)go({tab:b.dataset.tab,open:null})};
$('next').onclick=()=>{const l=slots(ui.day),n=l[l.findIndex(s=>s.i===ui.open)+1];if(n)go({open:n.i,seg:segOf(n),pane:'log'});else{const any=Object.values(S.ses[curId()]?.ex||{}).some(x=>x.s.some(q=>q.d));end=0;tick();wipe(innerWidth/2,innerHeight-40,()=>go({tab:any?'fin':'home',open:null}))}};
const setSwap=k=>{const s=cur(),q=ui.day+'-'+s.i,ses=S.ses[curId()];if(k===s.k)delete S.set.swap[q];else S.set.swap[q]=k;if(ses?.ex[s.i]&&!ses.ex[s.i].s.some(x=>x.d)){delete ses.ex[s.i];save('s-'+curId())}save('set');go({pane:'log'})};
$('main').onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset,s=cur();
 if(d.need){const i=draft.need.indexOf(d.need);i<0?draft.need.push(d.need):draft.need.splice(i,1);b.setAttribute('aria-pressed',i<0);$('pd').textContent=needText();return}
 if(d.feel){S.set.feel=feel()===d.feel?null:{d:ymd(),v:d.feel};save('set');return render()}
 if(d.goal){draft.goal=d.goal;$('pn').textContent='';document.querySelectorAll('[data-goal]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(d.plan)return d.plan==='save'?savePlan():(draft=null,go({tab:'setup'}));
 if(d.tab)go({tab:d.tab,open:null});
 else if(d.day){const y=scrollY;go({day:+d.day,seg:'w'});scrollTo(0,y)}
 else if(b.id==='start'){const n=slots(ui.day).find(x=>!entry(x).s.every(q=>q.d));wipe(ev.clientX||innerWidth/2,ev.clientY||innerHeight/2,()=>go({tab:'train',open:null,seg:n?segOf(n):'l'}))}
 else if(d.seg){ui.seg=d.seg;render()}
 else if(d.open)go({open:+d.open,pane:'log'});
 else if(b.id==='back')go({open:null});
 else if(d.pane){ui.pane=d.pane;render()}
 else if(d.tick){const x=touch(s),q=x.s[+d.tick],e=EX[x.k];q.d=!q.d;popped=q.d?+d.tick:null;if(q.d)buzz(15);if(x.s.every(z=>z.d))fresh.add(s.i);if(q.d&&q.r==null)q.r=range(s,e)[1];if(q.d&&e.k!=='min'&&!extra(s.i)){end=Date.now()+S.set.rest*1000;restK=x.k;tick()}
  const nx=x.s[+d.tick+1];if(q.d&&nx&&!nx.d&&q.w!=null)nx.w=q.w;save('s-'+curId());
  if(q.d&&counted({g:e.g})){const b=best(x.k,q);if(b&&beats(e,q,b)){const id=curId(),i=s.i,j=+d.tick;slam(q.w?q.w+' kg':(q.r||0)+' '+unit(e),'New best on '+e.n.toLowerCase());toast(`New best: ${e.n} ${setTxt(e,q)}`,()=>{const z=S.ses[id]?.ex[i]?.s[j];if(z){z.d=false;end=0;tick();save('s-'+id);render()}})}}render()}
 else if(d.step){const x=touch(s),q=x.s[+d.j],e=EX[x.k],f=d.k,st=f==='w'?(e.x?stepOf(e,q.w||0):2.5):unit(e)==='sec'?5:1,v=f==='r'&&q.r==null?range(s,e)[1]:q[f]||0;q[f]=Math.min(999,Math.max(0,Math.round((v+st*d.step)*100)/100));$(f+s.i+'-'+d.j).value=q[f];if(f==='w')reload(q.w);save('s-'+curId())}
 else if(d.guide)startG(d.guide)
 else if(d.g){if(d.g==='pause'){G.pause=!G.pause;G.t=Date.now();b.innerHTML=ICO(!G.pause)}else if(d.g==='next')stepG(1);else if(d.g==='prev')stepG(-1);else if(d.g==='end')go(G.seg==='w'?{tab:'train',seg:'l'}:{tab:'home'});else go({tab:'train',seg:G.seg})}
 else if(d.span){span=+d.span;render()}
 else if(d.rec){recs=d.rec;render()}
 else if(d.alt)setSwap(d.alt);
 else if(d.view){if(d3)yawTo=+d.view*Math.PI/180-Fig3D.az(shownKey())}
 else if(b.id==='slow'){slow=!slow;b.textContent=slow?'½×':'1×';b.setAttribute('aria-pressed',slow)}
 else if(b.id==='pp'){play=!play;b.innerHTML=ICO(play)}
 else if(b.id==='addset'||b.id==='delset'){const x=touch(s);if(b.id==='addset')x.s.push({w:x.s.at(-1).w,r:null,d:false});else x.s.pop();save('s-'+curId());render()}
 else if(b.id==='bsave'){const g=k=>$('b-'+k)?.value||'',bad=SCANF.map(([k])=>scanBad(k,g(k))).find(Boolean);if(bad){$('bn').textContent=bad;return}
  const cm=num($('bcm').value.replace(',','.')),kg=num($('bkg').value.replace(',','.')),x=lim('bmi',g('bmi')),bf=lim('bf',g('bf')),mm=lim('mm',g('mm'));if(cm||kg||x||bf||mm){S.body[ymd()]={cm,kg,bmi:x,bf,mm,u:0};save('b-'+ymd());if(kg>=30&&kg<=250)S.set.bw=kg;
   if(x||bf||mm){const o=S.set.scan||{};S.set.scan={bmi:x??o.bmi??null,bw:x?S.set.bw:o.bw??null,bf:bf??o.bf??null,mm:mm??o.mm??null,d:bf?ymd():o.d??null}}save('set');render();$('bn').textContent='Saved. Your plan is up to date.'}}
 else if(b.id==='copy'){try{await navigator.clipboard.writeText(JSON.stringify(S));$('note').textContent='Backup copied. Paste it somewhere safe.'}catch{$('paste').value=JSON.stringify(S);$('paste').select();$('note').textContent='Copy the text in the box.'}}
 else if(b.id==='restore'){try{const o=JSON.parse($('paste').value);if(!o||!o.ses)throw 0;mergeIn(clean(o));dirty.add('set');for(const k in S.ses)dirty.add('s-'+k);for(const k in S.body)dirty.add('b-'+k);local();flush();render();$('note').textContent='Backup restored.'}catch{$('note').textContent='That isn’t a complete backup. Paste it in the box and try again.'}}};
$('main').oninput=ev=>{const t=ev.target;
 if(t.dataset.scan){const k=t.dataset.scan,s=draft.scan||{bmi:null,bw:null,bf:null,mm:null,d:null};s[k]=lim(k,t.value);draft.newScan={...draft.newScan,[k]:1};if(k==='bf')s.d=s.bf?ymd():null;if(draft.newScan.bmi)s.bw=draft.bw;draft.scan=s.bmi||s.bf||s.mm?s:null;$('pn').textContent='';return redraw()}
 if(t.id==='ph'||t.id==='pw'){if(t.id==='ph')draft.h=readH(t.value);else{const n=num(t.value.replace(',','.'));draft.bw=n>=30&&n<=250?n:null;if(draft.scan&&draft.newScan?.bmi)draft.scan.bw=draft.bw}$('pn').textContent='';return redraw()}
 if(t.id==='scrub'){play=false;$('pp').innerHTML=ICO(false);ph=t.value/100;paint()}
 else if(t.dataset.f){const x=touch(cur());x.s[+t.dataset.j][t.dataset.f]=num(t.value.replace(',','.'));if(t.dataset.f==='w')reload(num(t.value.replace(',','.')));save('s-'+curId())}};
$('main').onchange=ev=>{const t=ev.target,f={pa:'ag',ps:'sx',px:'xp'}[t.id];if(f){draft[f]=+t.value;if(f==='ag')$('sd').hidden=draft.ag===0;return redraw()}if(t.id==='pick'){pick=t.value;render()}if(t.id==='back2'){S.set.back=t.value==='1';save('set')}if(t.id==='rest'){S.set[t.id]=+t.value;save('set')}};
$('tundo').onclick=()=>{$('toast').hidden=true;undo&&undo()};
$('tadd').onclick=()=>{end+=30000;tick()};$('tstop').onclick=()=>{end=0;tick()};
let restK=null;
function tick(){const l=Math.ceil((end-Date.now())/1000);$('timer').hidden=!end||l<-5;document.body.classList.toggle('rest',!$('timer').hidden);if(end)$('tleft').textContent=l>0?mm(l):'Go'}
setInterval(tick,500);
