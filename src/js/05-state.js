// ---------- State ----------
let ACCT=null;try{const a=JSON.parse(localStorage.getItem('afit-acct'));if(a&&/^[0-9a-f]{64}$/.test(a.token)&&/^[0-9a-f]{24}$/.test(a.id)&&/^[a-z0-9_.]{3,20}$/.test(a.name))ACCT=a}catch{}
const keyFor=a=>'athletic-fit-v1'+(a?':'+a.id:'');let KEY=keyFor(ACCT);const $=i=>document.getElementById(i),now=new Date();
const ymd=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const num=v=>{const n=parseFloat(v);return isFinite(n)&&n>=0?Math.min(n,999):null};
let S={set:{bw:62,lv:0,rest:90,back:true,goal:null,h:null,sx:0,ag:1,need:[],feel:null,scan:null,swap:{},u:0},ses:{},body:{}};
let ui={tab:'home',day:now.getDay(),seg:'w',open:null,pane:'log'},msg='Saved in this browser',store=null,play=!matchMedia('(prefers-reduced-motion:reduce)').matches,ph=0,end=0,pick='bench';
const LIM={bmi:[10,60],bf:[3,70],mm:[5,100]},lim=(k,v)=>{const n=v==null||v===''?null:num(String(v).replace(',','.').replace('%',''));return n!=null&&n>=LIM[k][0]&&n<=LIM[k][1]?n:null};
const cleanScan=s=>{if(!s||typeof s!=='object')return null;const r={bmi:lim('bmi',s.bmi),bw:num(s.bw),bf:lim('bf',s.bf),mm:lim('mm',s.mm),d:/^\d{4}-\d\d-\d\d$/.test(s.d)?s.d:null};return r.bmi||r.bf||r.mm?r:null};
const clean=o=>{const r={set:{...S.set},ses:{},body:{}};if(o&&typeof o==='object'){const s=o.set||{};r.set={bw:num(s.bw)||62,lv:[0,1,2].includes(s.lv)?s.lv:0,rest:num(s.rest)||90,back:s.back!==false,goal:GOALS[s.goal]?s.goal:null,h:+s.h>=120&&+s.h<=230?+s.h:null,sx:[0,1,2].includes(s.sx)?s.sx:0,ag:[0,1,2].includes(s.ag)?s.ag:1,need:Array.isArray(s.need)?s.need.filter(x=>Object.hasOwn(NEEDS,x)):[],feel:/^\d{4}-\d\d-\d\d$/.test(s.feel?.d)&&['good','tired','ill'].includes(s.feel.v)?{d:s.feel.d,v:s.feel.v}:null,scan:cleanScan(s.scan),swap:{},u:+s.u||0};
 for(const[k,x]of Object.entries(s.swap||{}))if(/^\d-\d+$/.test(k)&&EX[x])r.set.swap[k]=x;
 for(const[k,x]of Object.entries(o.ses||{}))if(/^\d{4}-\d\d-\d\d-\d$/.test(k)&&x&&x.ex){const ex={};for(const[i,z]of Object.entries(x.ex))if(/^\d+$/.test(i)&&z&&EX[z.k]&&Array.isArray(z.s))ex[i]={k:z.k,s:z.s.map(q=>({w:num(q?.w),r:num(q?.r),d:!!q?.d})),...(z.t?{t:1}:{})};r.ses[k]={ex,u:+x.u||0}}
 for(const[k,x]of Object.entries(o.body||{}))if(/^\d{4}-\d\d-\d\d$/.test(k)&&x)r.body[k]={kg:num(x.kg),cm:num(x.cm),bmi:lim('bmi',x.bmi),bf:lim('bf',x.bf),mm:lim('mm',x.mm),u:+x.u||0}}return r};
try{const r=localStorage.getItem(KEY);if(r)S=clean(JSON.parse(r))}catch{}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{msg='This browser is not saving data. Copy a backup before you leave.'}};
const dirty=new Set();let busy=false,tm;
const plain=x=>JSON.parse(JSON.stringify(x));
const docOf=id=>id==='set'?S.set:id[0]==='s'?S.ses[id.slice(2)]:S.body[id.slice(2)];
async function flush(){if(!store||busy)return;busy=true;for(const id of[...dirty]){dirty.delete(id);const d=docOf(id);if(!d)continue;try{await store.doc(id).set(plain(d));msg='Saved to your account'}catch{dirty.add(id);msg='Saved in this browser only';break}}busy=false;const m=$('msg');if(m)m.textContent=msg}
const save=id=>{const d=docOf(id);if(d)d.u=Date.now();local();dirty.add(id);clearTimeout(tm);tm=setTimeout(flush,900)};
const mergeIn=r=>{for(const[g,p]of[['ses','s-'],['body','b-']]){for(const[k,x]of Object.entries(r[g]))if(!S[g][k]||x.u>S[g][k].u)S[g][k]=x;for(const k in S[g])if(!r[g][k]||S[g][k].u>r[g][k].u)dirty.add(p+k)}if(r.set.u>S.set.u)S.set=r.set;else if(S.set.u>r.set.u)dirty.add('set')};
