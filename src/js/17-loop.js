// ---------- Animation ----------
let clock=0,prev=0;
// While resting, the figure moves into the timer bar whenever the big picture isn't on screen.
let inDock=false;
const docked=()=>{if(!d3||!end||$('timer').hidden||(ui.tab==='play'&&G))return false;const h=$('f3');return!h||h.getBoundingClientRect().bottom<90};
const running=()=>ui.tab==='play'&&G?!G.pause:inDock||play;
function place(){const n=docked();$('rf').hidden=!n;if(n===inDock)return;inDock=n;const t=n?$('rf'):$('f3');if(t)t.append(Fig3D.el())}
const shownKey=()=>{if(inDock){const s=inEx()&&cur();return s?keyOf(s):restK}const f=$('fig');if(!f)return null;if(f.dataset.k)return f.dataset.k;const s=cur();return s?keyOf(s):null};
window.EXP=Object.fromEntries(Object.entries(EX).map(([k,e])=>[k,e.p]));
let d3=false,queue=[],yawTo=null;
function paint(){const id=shownKey();if(!id)return;const e=EX[id],h=$(inDock?'rf':'f3');if(d3&&h){const w=h.clientWidth,t=h.clientHeight;if(w&&t)Fig3D.draw(id,e,w,t,Fig3D.loop(id)?.5:ph,ph);return}const k=P[e.p];if(k.spin||k.ac)k._a=clock/(k.ac?480:260);$('fig').innerHTML=draw(e,ph)}
const PER={walk:1150,carry:1150,bike:1000,armc:2200,erg:2600,climb:1300,jack:1100};
// A rep the way a lifter does it: about 2 s lowering, a short pause, about 1 s lifting.
const IN='Lower slowly, breathe in',OUT='Lift, breathe out',LIFT=['bar','db','one','mac','bw'],soft=x=>x*x*(3-2*x);
// Speed through a rep, added up into position: a lift slows at the hard point just before half-way, and lowering is steady and controlled.
const pace=v=>{const o=[0];for(let i=1;i<=60;i++)o.push(o[i-1]+v((i-.5)/60));return x=>{const f=Math.min(60,Math.max(0,x*60)),i=Math.min(59,f|0);return(o[i]+(o[i+1]-o[i])*(f-i))/o[60]}};
const lift=pace(x=>Math.sin(Math.PI*x)**.75*(1-.45*Math.exp(-(((x-.42)/.14)**2)))),lower=pace(x=>Math.sin(Math.PI*x)**.45);
function rep(e,id,t){const dn=d3&&Fig3D.down(id),A=dn?2100:1100,B=dn?1100:2100,H=350,x=t%(A+B+2*H);
 if(x<A)return[(dn?lower:lift)(x/A),dn?IN:OUT];if(x<A+H)return[1,'Pause'];if(x<A+H+B)return[1-(dn?lift:lower)((x-A-H)/B),dn?OUT:IN];return[0,'Reset']}
function hold(t){const x=t%7000;return x<1600?[soft(x/1600),'Ease in']:x<5400?[1,'Hold and breathe']:[1-soft((x-5400)/1600),'Ease out']}
// Fast screens refresh 120 times a second; 60 looks the same and costs half. The slowest devices get a steady 30.
// The big picture is only drawn while some of it can be seen.
const inView=()=>{const h=$(inDock?'rf':'f3');if(!d3||!h)return true;const b=h.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight};
function frame(t){if(t-prev<(d3&&Fig3D.tier()>2?28:10.5))return requestAnimationFrame(frame);const dt=Math.min(60,t-prev);prev=t;if(d3){Fig3D.f++;if(Fig3D.tier()>1)document.body.classList.add('lite')}if(ui.tab==='film'||ui.tab==='fin'){(ui.tab==='film'?filmFrame:finFrame)(dt);return requestAnimationFrame(frame)}if(ui.tab==='site'){siteFrame(dt);return requestAnimationFrame(frame)}if(d3)place();if(d3&&queue.length){const n=queue.shift();if(n.isConnected){n.replaceChildren(Fig3D.thumb(n.dataset.th,EX[n.dataset.th]));if(!running())paint()}}const id=running()&&shownKey();if(d3&&yawTo!=null){const y=Fig3D.yaw(),d=yawTo-y;if(Math.abs(d)<.01){Fig3D.yaw(yawTo);yawTo=null}else Fig3D.yaw(y+d*Math.min(1,dt/130));if(!running())paint()}
 if(id){clock+=dt*(slow?.5:1);const e=EX[id],loop=d3&&Fig3D.loop(id);let cue='';
  if(loop)ph=(clock%(PER[e.p]||2000))/(PER[e.p]||2000);else if(e.g==='str')[ph,cue]=hold(clock);else if(LIFT.includes(e.k)&&!PER[e.p]&&!PER[id])[ph,cue]=rep(e,id,clock);else{const c=PER[e.p]||3400,x=(clock%c)/c;ph=(1-Math.cos(x*2*Math.PI))/2;if(e.k==='sec')cue='Hold and breathe'}
  if(inView())paint();const r=$('scrub');if(r)r.value=ph*100;const q=$('cue'),w=clock<2500?'Drag to turn':cue;if(q&&q.textContent!==w)q.textContent=w}
 requestAnimationFrame(frame)}
// Puts the shared 3D canvas into the current screen and queues the small pictures.
function mount(){if(!d3)return;const bm=$('bm');if(bm)bm.replaceChildren(Fig3D.map(glow()));inDock=docked();const h=$(inDock?'rf':'f3');if(h)h.append(Fig3D.el());queue=[...document.querySelectorAll('[data-th]')]}
let grab=null;
$('main').addEventListener('pointerdown',e=>{if(d3&&e.target.closest('#f3')){grab=[e.clientX,Fig3D.yaw()];e.target.setPointerCapture?.(e.pointerId)}});
$('main').addEventListener('pointermove',e=>{if(grab){yawTo=null;Fig3D.yaw(grab[1]-(e.clientX-grab[0])*.011);if(!running())paint()}});
for(const n of['pointerup','pointercancel'])$('main').addEventListener(n,()=>grab=null);
addEventListener('resize',()=>{if(!running())paint()});
const load=src=>new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
// The flat drawing stays on screen until the 3D figure is ready, and if a phone can't run it.
(async()=>{try{await Promise.all([load('three.min.js'),load('body.js')]);await load('fig3d.js');if(!window.Fig3D||!await Fig3D.load())return;d3=true;document.body.classList.add('d3');Fig3D.el().addEventListener('webglcontextlost',()=>{d3=false;document.body.classList.remove('d3');render()});mount();paint()}catch{}})();
try{const u=JSON.parse(sessionStorage.getItem('afit-ui'));if(u&&u.on===ymd()&&['home','train','progress','guide','setup'].includes(u.tab))Object.assign(ui,{tab:u.tab,day:+u.day||0,seg:SEG.some(q=>q[0]===u.seg)?u.seg:'w',open:Number.isInteger(u.open)?u.open:null,pane:['log','how','swap'].includes(u.pane)?u.pane:'log'})}catch{}
filmTo=cta=>ACCT||ls('afit-guest')?'home':cta?'account':'site';filmCta=()=>ACCT||ls('afit-guest')?'Back to training':'Create your account';
if(!ACCT&&!ls('afit-guest')){siteBack=!!ls('athletic-fit-seen');af.mode=siteBack?'in':'up';ui.tab=location.search.includes('state=')?'account':location.hash==='#intro'?'film':'site';ui.open=null}else if(location.hash==='#intro'){ui.tab='film';ui.open=null}ls('athletic-fit-seen','1');
render();requestAnimationFrame(frame);fitReturn();
}
