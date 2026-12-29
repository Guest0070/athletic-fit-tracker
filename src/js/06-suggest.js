// ---------- Suggested weight ----------
const LV=[1,1.4,1.8],stepOf=(e,w)=>(e.k==='db'||e.k==='one')?(w<10?1:2.5):2.5;
const rnd=(e,w)=>{const s=stepOf(e,w);w=Math.round(w/s)*s;return e.k==='bar'?Math.max(e.g==='bi'?10:20,w):Math.max(s,w)};
const curId=()=>ymd()+'-'+ui.day,keyOf=s=>S.set.swap[ui.day+'-'+s.i]||s.k;
const unit=e=>e.k==='sec'||e.u==='sec'?'sec':e.k==='min'?'min':'reps';
function range(s,e){const o=EX[s.k];if(extra(s.i))return[s.lo,s.hi];if(unit(e)==='sec'&&unit(o)!=='sec')return[30,45];if(unit(o)==='sec'&&unit(e)!=='sec')return[10,15];return[s.lo,s.hi]}
function last(k,before){let easy;for(const id of Object.keys(S.ses).sort().reverse()){if(before&&id>=before)continue;for(const x of Object.values(S.ses[id].ex))if(x.k===k){const d=x.s.filter(q=>q.d);if(d.length){if(!x.t)return{id,d};easy??={id,d}}}}return easy}
function suggest(s,e,k){
 if(s.g==='w')return{w:null,t:e.k==='min'?s.lo+' min, easy':'No weight',y:'Move smoothly. This should wake the muscles up, not tire them.'};
 if(s.g==='s')return{w:null,t:'Hold 30 seconds, twice',y:'A mild pull is right. Back off if it hurts, and keep breathing.'};
 if(!e.x)return{w:null,t:e.k==='min'?s.lo+' min':'Body weight',y:e.k==='min'?'Ease in for the first 2 minutes.':'Add reps or time first. Once every set hits the top number, slow the lowering or add a little weight.'};
 const[lo,hi]=range(s,e),l=last(k,curId());let w,y;
 if(l&&l.d.some(q=>q.w)){const m=Math.max(...l.d.map(q=>q.w||0));if(l.d.length>=s.n&&l.d.every(q=>q.r>=hi&&(q.w||0)>=m)){w=m+stepOf(e,m);y=`You got ${hi} reps on every set last time, so go up.`}
  else if(l.d[0].r!=null&&l.d[0].r<lo){w=Math.min(m,rnd(e,m*.9));y=`Last time fell under ${lo} reps, so go a bit lighter.`}
  else{w=m;y=`Same as last time. Move up once every set reaches ${hi} reps.`}}
 else{w=rnd(e,liftBw()*sexX(e)*e.x*LV[S.set.lv]*(S.set.back&&week()===1?.9:1));y=S.set.back?'Starting estimate. If you’ve lifted this before a break, use about 75% of your old weight. Finish with 3 good reps to spare.':'Starting estimate. You should finish with 2 good reps to spare. If not, go lighter.'}
 if(isToday(ui.day)&&tired()){const x=rnd(e,w*.9);if(x<w){w=x;y='About 10% lighter today. Stop each set with 3 good reps left.'}}
 return{w,t:w+' kg'+(e.k==='db'?' each hand':e.k==='bar'?' total, with the bar':''),y}}
function ramp(e,w){if(!e.x||!w)return'<p style="margin-bottom:12px"><b>Lighter sets first:</b> 2 easy sets of 8 on the lat pulldown at about half your usual weight. Don’t log these.</p>';
 const m=e.k==='bar'?20:stepOf(e,w),seen=[];for(const[f,r]of[[.4,10],[.6,6],[.8,3]]){const st=stepOf(e,w),v=Math.max(m,Math.round(w*f/st)*st);if(v<w&&!seen.some(q=>q[0]===v))seen.push([v,r])}
 return seen.length?`<p style="margin-bottom:12px"><b>Lighter sets first:</b> ${seen.map(q=>q[0]+' kg × '+q[1]).join(', then ')}. Don’t log these.</p>`:''}
function entry(s){const k=keyOf(s),e=EX[k],x=S.ses[curId()]?.ex[s.i];if(x&&(x.k===k))return x;const g=suggest(s,e,k);return{k,s:Array.from({length:s.n},()=>({w:g.w,r:null,d:false}))}}
function touch(s){const id=curId();S.ses[id]??={ex:{},u:0};const x=S.ses[id].ex[s.i]=entry(s);if(isToday(ui.day)&&tired()&&!x.s.some(q=>q.d))x.t=1;return x}

