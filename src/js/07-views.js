// ---------- Views ----------
const NEAR=[['pull','row'],['fly','press'],['squat','single','quad'],['hinge','glute','ham'],['lat','ohp'],['rear','row']];
const near=(z,g)=>z===g||(['fly','lat','rear','pull','single','quad','glute','ham'].includes(g)&&NEAR.some(n=>n.includes(g)&&n.includes(z)));
const nice=d=>{const[,m,x]=d.split('-');return+x+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]};
const bars=(r,u,c)=>{const m=Math.max(...r.map(x=>x[1]),1);return r.map(([d,v])=>`<div class="bar" style="--c:${c}"><span>${nice(d)}</span><i style="width:${Math.max(3,v/m*100)}%"></i><b>${v} ${u}</b></div>`).join('')};
const FULL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>',BACK='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',GEAR='<svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/></svg>';
const ICO=p=>p?'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>';
const hits=()=>Object.entries(S.ses).flatMap(([id,z])=>Object.entries(z.ex).map(([i,x])=>({id,i,x,g:EX[x.k].g,d:x.s.filter(q=>q.d)}))).filter(h=>h.d.length);
const isLift=h=>!['abs','cardio','warm','warmc','str'].includes(h.g);
const weekStart=()=>{const n=new Date(),q=(n.getDay()+6)%7;return dayNo(ymd())-q};
const level=(v,st)=>{let l=0;while(l<3&&v>=st[l+1])l++;const lo=st[l],hi=st[l+1]??st[l];return{l:l+1,p:l===3?1:(v-lo)/(hi-lo),left:Math.max(0,hi-v)}};
