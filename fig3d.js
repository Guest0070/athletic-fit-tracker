// 3D figure for the tracker. Units are cm: x forward, y up, z to the figure's right. Floor is y = 0.
// Pose a/b: [hipX, hipY, torso lean, handX, handY, handZ, ankleX, ankleY, ankleZ]. Left side mirrors the right unless H2/F2 are given.
(()=>{
const S0=[0,93.5,0,4,79,25,0,8,12],SEAT=['pad',-20,50,22,50,40];
const P3={
map:{a:[0,93.5,0,5,82,42,0,8,15],b:[0,93.5,0,5,82,42,0,8,15],g:'open',az:90},
stand:{a:S0,b:S0,g:'x'},
bench:{dn:1,a:[0,54,-90,-38,108,41,28,8,37],b:[0,54,-90,-30,74,41,28,8,37],ea:[-41,80,33],eb:[-35,38,40],ko:.9,g:'p',q:[['pad',-72,38.5,16,38.5,28]]},
dbbench:{dn:1,a:[0,54,-90,-40,110,24,28,8,37],b:[0,54,-90,-33,75,44,28,8,37],ea:[-41,82,30],eb:[-37,40,43],ko:.9,g:'p',q:[['pad',-72,38.5,16,38.5,28]]},
incline:{dn:1,a:[0,55,-55,-30,142,24,28,8,37],b:[0,55,-55,-20,98,45,28,8,37],ea:[-34,112,31],eb:[-30,64,45],ko:.9,g:'p',q:[['pad',-60,81,-12,44,28],['pad',-10,39.5,20,41,30]]},
ibench:{dn:1,a:[0,55,-55,-30,140,41,28,8,37],b:[0,55,-55,-16,97,41,28,8,37],ea:[-34,110,34],eb:[-28,62,41],ko:.9,g:'p',q:[['pad',-60,81,-12,44,28],['pad',-10,39.5,20,41,30]]},
cpress:{a:[0,62,-4,22,99,26,42,8,16],b:[0,62,-4,51,103,20,42,8,16],eo:.6,g:'p',q:[SEAT,['pad',-17,58,-21,122,34],['lever',34,170]]},
pushup:{dn:1,a:[5,41,71,48,7,28,-76,16,9],b:[9,22,85,48,7,30,-76,16,9],ea:[40,34,32],eb:[34,32,46],g:'flat',fa:[-62,-68],q:[['mat',-90,95]]},
climb:{a:[5,43,71,48,7,22,-76,16,9],b:[5,43,71,48,7,22,16,16,9],F2:[[16,16,-9],[-76,16,-9]],g:'flat',fa:[-62,-40],fa2:[-40,-62],q:[['mat',-90,95]]},
row:{a:[-20,87,54,22,53,30,0,8,15],b:[-20,87,52,4,85,30,0,8,15],ea:[18,90,28],eb:[-8,112,40],g:'p'},
csrow:{a:[-5,74,45,30,46,27,-64,15,10],b:[-5,74,45,10,74,33,-64,15,10],ea:[26,82,27],eb:[4,104,40],g:'n',fa:[-25,-25],hd:[30,30],q:[['pad',2,56,42,96,28]],az:25},
crow:{a:[0,46,12,62,66,7,74,32,10],b:[0,46,-4,20,64,9,74,32,10],ea:[34,72,20],eb:[-17,66,27],g:'n',fa:[62,62],q:[['pad',-30,31,46,31,30],['foot',86,34],['cab',135,60,0]],az:20},
onerow:{a:[-12,84,75,33,37,24,-16,8,16],b:[-12,84,72,8,80,25,-16,8,16],g:'n',H2:[[40,48,-20],[40,48,-20]],gL:'flat',F2:[[6,8,-16],[6,8,-16]],q:[['pad',12,39,100,39,28,-20]]},
ohp:{a:[0,93.5,-3,17,146,31,0,8,14],b:[0,93.5,0,2,198,31,0,8,14],ea:[13,114,32],eb:[6,164,32],g:'p'},
sohp:{a:[0,62,-6,2,122,42,42,8,20],b:[0,62,-6,-3,168,22,42,8,20],ea:[-2,86,44],eb:[2,134,34],g:'p',q:[SEAT,['pad',-18,58,-26,130,34]]},
arnold:{a:[0,62,-6,20,116,13,42,8,20],m:[.45,3,126,42,-2,92,46],b:[0,62,-6,-3,168,20,42,8,20],ea:[13,86,20],eb:[2,134,33],g:'s',g2:'p',q:[SEAT,['pad',-18,58,-26,130,34]]},
macohp:{a:[0,62,-6,6,118,40,42,8,20],b:[0,62,-6,0,164,28,42,8,20],ea:[-2,84,42],eb:[2,134,36],g:'p',q:[SEAT,['pad',-18,58,-26,130,34],['lever',-34,120]]},
pulldown:{az:-40,a:[0,62,2,10,164,52,42,8,16],b:[0,62,-17,12,107,50,42,8,16],ea:[4,130,42],eb:[-10,80,44],g:'p',q:[SEAT,['cab',12,235,0],['roller',22,80]]},
cpull:{az:-40,a:[0,62,4,12,168,7,42,8,16],b:[0,62,-17,14,104,9,42,8,16],ea:[10,132,18],eb:[-12,80,31],g:'n',q:[SEAT,['cab',14,235,0],['roller',22,80]]},
pullup:{az:-40,a:[0,112,0,3,215,42,-16,31,9],b:[-6,150,8,3,215,42,-32,72,9],ea:[2,185,36],eb:[-6,168,44],g:'p',f0:1},
hang:{a:[0,114,0,3,215,28,4,29,9],b:[-6,117,-14,3,215,28,40,92,9],c:[0,25],eo:.4,g:'p',f0:1},
dhang:{az:-40,a:[-2,114,-2,3,215,28,-8,29,8],b:[2,114,2,3,215,28,4,29,8],eo:.4,g:'p',f0:1},
curl:{fk:1,a:[0,93.5,-1,9,79,25,0,8,14],b:[0,93.5,-2,26,139,23,0,8,14],ea:[0,113,25],eb:[2,113,25],g:'s'},
hammer:{fk:1,a:[0,93.5,0,6,79,26,0,8,14],b:[0,93.5,0,26,139,24,0,8,14],ea:[0,113,26],eb:[2,113,26],g:'n'},
preacher:{fk:1,a:[0,64,16,60,70,16,42,8,20],b:[0,64,16,36,120,15,42,8,20],ea:[30,88,18],eb:[30,88,18],g:'s',q:[SEAT,['pad',24,92,51,64,40]]},
incurl:{fk:1,a:[0,55,-38,-24,31,28,38,8,24],b:[0,55,-38,-1,94,28,38,8,24],ea:[-27,66,28],eb:[-26,66,28],g:'s',q:[['pad',-50,98,-14,45,28],['pad',-10,39.5,20,41,30]]},
pushdown:{fk:1,a:[-4,92,9,33,122,12,0,8,14],b:[-4,92,9,19,80,13,0,8,14],ea:[3,111,25],eb:[4,111,25],g:'p',q:[['cab',40,225,0]]},
ohext:{fk:1,a:[0,93.5,0,-22,146,4,0,8,14],b:[0,93.5,0,0,199,4,0,8,14],ea:[7,164,21],eb:[6,164,21],g:'n',one:1},
kick:{az:20,fk:1,a:[-16,87,62,8,66,24,0,8,13],b:[-16,87,62,-32,100,24,0,8,13],ea:[2,98,25],eb:[2,99,25],g:'n'},
fly:{ha:1,a:[0,92,6,12,138,76,0,8,14],b:[0,92,8,62,126,5,0,8,14],ea:[-2,136,48],eb:[34,134,28],g:'n',F2:[[20,8,-10],[20,8,-10]],q:[['cab',-30,190,130],['cab',-30,190,-130]],az:62},
lhfly:{ha:1,a:[0,92,4,-6,90,56,0,8,14],b:[0,92,4,56,152,6,0,8,14],ea:[-8,114,42],eb:[30,138,28],g:'n',F2:[[20,8,-10],[20,8,-10]],q:[['cab',-30,14,130],['cab',-30,14,-130]],az:62},
pecdeck:{ha:1,a:[0,62,-4,14,108,74,42,8,18],b:[0,62,-4,52,108,7,42,8,18],eo:.7,g:'n',q:[SEAT,['pad',-17,58,-21,128,34],['levers']],az:60},
lateral:{ha:1,a:S0,b:[0,93.5,2,8,138,78,0,8,12],eo:0,g:'x',az:68},
clateral:{ha:1,a:[0,93.5,0,12,78,6,0,8,12],b:[0,93.5,0,8,136,78,0,8,12],g:'x',H2:[[14,110,-52],[14,110,-52]],gL:'y',q:[['cab',14,14,-70],['pole',14,-56]],az:68},
facepull:{az:-30,a:[0,92.5,-3,58,146,9,0,8,14],b:[0,92.5,-6,16,155,27,0,8,14],ea:[28,140,16],eb:[-4,142,48],g:'n',rope:1,q:[['cab',140,152,0]]},
squat:{dn:1,gl:1,a:[0,92.5,3,-8,3,42,0,8,19],b:[-29,46,36,-8,3,42,0,8,19],r:1,ep:[-.4,-1,.05],ko:.5,yaw:10,hd:[2,10],g:'p'},
goblet:{dn:1,gl:1,a:[0,92.5,1,21,-14,5,0,8,20],b:[-23,44,22,21,-14,5,0,8,20],r:1,ko:.6,yaw:10,ep:[0,-1,.35],hd:[0,6],g:'n',one:1},
sumo:{dn:1,gl:1,hg:1,a:[0,86,3,8,75,5,0,8,38],b:[-12,50,16,10,38,5,0,8,38],ko:1.1,g:'n',one:1,yaw:34,hd:[0,6],az:62},
wsquat:{dn:1,gl:1,a:[0,93,1,34,-46,16,0,8,19],b:[-27,45,31,56,14,14,0,8,19],r:2,ko:.5,yaw:10,hd:[0,8],g:'open'},
legpress:{dn:1,a:[0,42,-50,10,33,30,55,101,15],b:[0,42,-50,10,33,30,32,76,15],ko:.35,g:'n',hd:[-25,-25],q:[['pad',-48,80,-8,34,36],['pad',-8,27,18,29,40],['sled']],az:12},
calf:{az:-48,hg:1,a:[-1,102,0,3,87,25,-.5,17.3,11],b:[4,113,0,7,98,25,5,28,11],g:'x',fa:[12,-36],q:[['step',14,12]]},
mcalf:{az:-48,a:[-1,102,0,10,-3,24,-.5,17.3,11],b:[4,113,0,10,-3,24,5,28,11],r:1,g:'n',fa:[12,-36],q:[['step',14,12],['shoulderpads']]},
scalfr:{az:-20,a:[0,62,-3,26,72,12,41.5,15.5,12],b:[0,62,-3,26,75,12,46,27,12],g:'open',fa:[10,-32],q:[SEAT,['step',56,10],['thighpad']]},
rdl:{az:22,dn:1,gl:1,hg:1,a:[0,93.5,0,20,79,25,0,8,12],b:[-27,86,74,20,44,26,0,8,12],hd:[0,50],g:'p'},
dead:{az:26,gl:1,hg:1,bx:7,a:[-24,57,56,18,23.5,27,0,8,11],b:[0,93.5,0,20,79,27,0,8,11],hd:[24,0],g:'p'},
thrust:{a:[-8,30,-62,2,46,32,42,8,16],b:[0,52,-90,2,69,32,42,8,16],g:'p',q:[['pad',-78,36,-38,36,60]]},
bridge:{a:[0,14,-90,10,7,30,36,8,14],b:[-4,38,-119,8,7,30,36,8,14],hd:[-90,-88],g:'flat',q:[['mat',-75,55]]},
bulgar:{dn:1,gl:1,hg:1,a:[0,91,6,3,77,26,12,8,9],b:[-14,50,14,-2,37,26,12,8,9],g:'x',F2:[[-62,50,-9],[-62,50,-9]],fa2:[200,200],hd:[0,4],q:[['pad',-86,38,-52,38,60]],az:28},
lunge:{dn:1,gl:1,hg:1,a:[2,93.5,0,6,79,25,4,8,10],b:[-22,50,4,-18,36,25,4,8,10],g:'x',F2:[[2,8,-10],[-68,18,-10]],fa2:[0,-52],step:1,hd:[0,0],az:28},
legext:{la:[42,64],a:[0,64,-10,4,52,28,44,21,10],b:[0,64,-10,4,52,28,85,72,10],g:'x',q:[['pad',-20,51,34,51,44],['pad',-20,60,-31,124,36],['shinpad',1]]},
sitcurl:{la:[42,64],a:[0,64,-10,4,52,28,85,69,10],b:[0,64,-10,4,52,28,30,24,10],g:'x',q:[['pad',-20,51,34,51,44],['pad',-20,60,-31,124,36],['shinpad',-1],['roller',30,80]]},
lcurl:{la:[-42,72],a:[0,73,90,66,46,24,-85,72,10],b:[0,73,90,66,46,24,-31,112,10],g:'p',hd:[60,60],q:[['pad',-30,56,68,56,36],['shinpad',-1]],az:14},
crunchc:{a:[0,49,8,15,17,9,-42,9,10],b:[-4,47,60,15,17,9,-42,9,10],c:[0,55],r:1,g:'n',rope:1,ep:[0,-1,.3],fa:[188,188],q:[['cab',24,225,0],['mat',-60,60]]},
hyper:{az:18,a:[0,90,122,14,-8,-5,-60,31,11],b:[0,90,47,14,-8,-5,-60,31,11],r:1,ep:[.2,-1,.7],g:'open',c:[25,0],q:[['pad',4,68,18,84,34],['heel',-64,22]]},
hipout:{a:[0,62,-4,4,54,30,42,8,7],b:[0,62,-4,4,54,30,34,8,40],g:'x',ko:[0,1.1],q:[SEAT,['pad',-17,58,-21,122,34],['kneepads',1]],az:66},
hipin:{a:[0,62,-4,4,54,30,34,8,40],b:[0,62,-4,4,54,30,42,8,7],g:'x',ko:[1.1,0],q:[SEAT,['pad',-17,58,-21,122,34],['kneepads',-1]],az:66},
plank:{a:[0,26,83,71,6,16,-83,17,9],b:[0,28,83,71,6,16,-83,17,9],g:'fist',fa:[-68,-68],q:[['mat',-95,90]]},
splank:{a:[0,24,63,4,46,6,-84,19,0],b:[0,36,74,5,58,6,-84,19,0],ea:[24,82,6],eb:[25,92,6],rl:90,g:'open',H2:[[50,6,28],[48,6,28]],gL:'fist',epL:[0,-1,-.6],F2:[[-84,9,0],[-84,9,0]],kp:[0,0,1],fp:1,q:[['mat',-95,90]],az:12},
wheel:{a:[-2,49,66,46,10,8,-42,9,10],b:[27,38,86,124,10,8,-42,9,10],g:'p',fa:[188,188],q:[['mat',-60,30]]},
revcr:{a:[0,14,-90,8,7,30,50,46,9],b:[-6,24,-108,8,7,30,0,74,9],g:'flat',c:[0,20],q:[['mat',-75,70]]},
lraise:{la:[0,14],a:[0,14,-90,8,7,30,85,18,8],b:[0,14,-90,8,7,30,16,98,8],g:'flat',q:[['mat',-75,95]]},
decl:{a:[0,72,-112,-1,20,11,45,66,10],b:[0,72,-91,-1,20,11,45,66,10],c:[0,35],r:1,ep:[0,.15,1],g:'open',fa:[20,20],q:[['pad',-66,33,17,66,32],['roller',50,76]],az:20},
crunch:{a:[0,14,-90,-1,20,11,40,8,14],b:[0,14,-76,-1,20,11,40,8,14],c:[0,48],r:1,ep:[0,.15,1],g:'open',q:[['mat',-75,60]],az:20},
bug:{a:[0,14,-90,-44,70,20,48,54,10],b:[0,14,-90,-100,24,20,48,54,10],g:'open',H2:[[-44,70,-20],[-44,70,-20]],gL:'open',F2:[[48,54,-10],[85,18,-10]],q:[['mat',-100,95]]},
catcow:{a:[0,50,79,47,7,20,-42,9,10],b:[0,48,79,47,7,20,-42,9,10],c:[62,-40],g:'flat',fa:[188,188],q:[['mat',-65,75]]},
jack:{a:[0,93.5,0,3,79,25,0,8,9],b:[0,87,0,3,193,16,0,8,38],arc:1,g:'x',az:70},
armc:{a:S0,b:S0,ac:1,g:'x'},
apart:{a:[0,93.5,0,57,138,13,0,8,14],b:[0,93.5,-3,8,140,77,0,8,14],g:'p',band:1,az:58},
legsw:{la:[0,93],a:[0,93.5,8,-6,80,28,-46,24,9],b:[0,93.5,-6,-6,80,28,60,40,9],g:'open',H2:[[30,112,-34],[30,112,-34]],gL:'y',F2:[[0,8,-10],[0,8,-10]],q:[['pole',30,-36]]},
schest:{a:[2,93.5,0,-8,142,74,2,8,12],b:[22,93.5,5,-10,142,66,18,8,12],g:'y',H2:[[6,79,-25],[12,79,-25]],gL:'x',F2:[[14,8,-12],[20,8,-12]],q:[['pole',-10,80]],az:55},
stri:{a:[0,93.5,0,-14,150,14,0,8,12],b:[0,93.5,0,-19,132,8,0,8,12],ep:[0,1,.35],g:'open',H2:[[0,172,14],[-2,176,8]],gL:'open',epL:[0,.5,-1]},
child:{az:20,a:[-10,48,84,58,7,17,-42,9,10],b:[-34,32,93,58,7,17,-42,9,10],c:[0,20],g:'flat',fa:[188,188],q:[['mat',-65,75]]},
cobra:{a:[0,17,87,40,7,26,-85,11,9],b:[0,17,64,40,7,26,-85,11,9],c:[0,-44],g:'flat',fa:[190,190],hd:[88,8],q:[['mat',-105,75]]},
squad:{a:[0,93.5,0,-20,78,14,-26,70,11],b:[0,93.5,0,-20,92,14,-16,84,11],g:'n',H2:[[34,120,-34],[34,120,-34]],gL:'y',F2:[[0,8,-10],[0,8,-10]],q:[['pole',34,-36]]},
sham:{a:[0,14,4,46,30,12,84,10,9],b:[0,14,36,74,24,10,84,10,9],c:[0,46],g:'open',fa:[78,78],q:[['mat',-30,100]]},
hipf:{a:[-2,50,-2,38,64,11,40,8,10],b:[14,46,-4,42,64,11,40,8,10],g:'open',F2:[[-46,9,-10],[-46,9,-10]],fa2:[188,188],q:[['mat',-65,60]]},
knee:{a:[0,14,-90,8,50,10,48,48,9],b:[0,14,-90,-4,48,10,18,46,9],g:'n',F2:[[85,16,-10],[85,16,-10]],q:[['mat',-75,95]]},
scalf:{a:[4,87,8,58,136,20,-30,8,10],b:[12,85,13,58,136,20,-30,8,10],g:'wall',F2:[[26,8,-10],[26,8,-10]],q:[['wall',63]],az:-38},
carry:{az:30,gait:22,hold:1,a:S0,b:S0,g:'x'},
walk:{gait:27,up:14,a:[0,92,4,0,0,0,0,8,10],b:[0,92,4,0,0,0,0,8,10],g:'fist',q:[['tread']]},
bike:{spin:17,cr:[22,34],a:[-2,99,34,64,112,20,0,0,9],b:[-2,99,34,64,112,20,0,0,9],g:'x',hd:[10,10],q:[['bike']]},
erg:{a:[42,44,26,112,64,8,92,32,9],b:[4,44,-20,18,72,8,92,32,9],g:'p',fa:[40,55],q:[['rail'],['cab',134,58,0]]}
};
const T=window.THREE,B=window.BODY;if(!T||!B)return;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),rad=Math.PI/180,mix=(a,b,p)=>a+(b-a)*p;
const dec=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const J={};for(const k in B.j)J[k]=V(...B.j[k]);
const basis=(d,h)=>{const x=d.clone().normalize(),y=h.clone().addScaledVector(x,-h.dot(x));if(y.lengthSq()<1e-6)y.set(x.y,-x.x,.01);y.normalize();return new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y))};
const rot=(d,h,d0,h0)=>Q().setFromRotationMatrix(basis(d,h).multiply(basis(d0,h0).transpose()));
const ax=(v,a)=>Q().setFromAxisAngle(v,a),Zx=V(0,0,1);
const rest={};
for(const s of'LR'){const u=J['farm'+s].clone().sub(J['arm'+s]),f=J['hand'+s].clone().sub(J['farm'+s]),h=V().crossVectors(u,f).normalize(),dh=J['f31'+s].clone().sub(J['hand'+s]).normalize();
 let g=J['f21'+s].clone().sub(J['f51'+s]);g.addScaledVector(dh,-g.dot(dh)).normalize();let n=J['tip'+s].clone().sub(J['f31'+s]);n.addScaledVector(dh,-n.dot(dh)).addScaledVector(g,-n.dot(g)).normalize();
 rest[s]={u,f,h,dh,g,n,un:u.clone().normalize(),lu:u.length(),lf:f.length(),th:J['shin'+s].clone().sub(J['thigh'+s]),sh:J['foot'+s].clone().sub(J['shin'+s])};rest[s].tn=rest[s].th.clone().normalize();rest[s].cx=V().crossVectors(dh,n)}
const GRIP=9;
// The poses were written for a body with a 45 cm torso and 60.5 cm arms. These carry them over to this one.
const ANK=J.footR.y-8,OLDT=45,ARMK=(rest.R.lu+rest.R.lf+GRIP)/60.5,TUR=J.armR.clone().sub(J.pelvis);

// Swings a point round a joint instead of cutting straight across.
const arcTo=(c,a,b,p)=>{const u=a.clone().sub(c),v=b.clone().sub(c),l=mix(u.length(),v.length(),p),q=Q().slerp(Q().setFromUnitVectors(u.clone().normalize(),v.normalize()),p);return u.normalize().applyQuaternion(q).multiplyScalar(l).add(c)};
// ---------- Solver: fills bone positions and rotations ----------
const bone={};B.bones.forEach(n=>bone[n]={p:V(),q:Q()});
const set=(n,p,q)=>{bone[n].p.copy(p);bone[n].q.copy(q)};
const child=(par,n)=>J[n].clone().sub(J[par]).applyQuaternion(bone[par].q).add(bone[par].p);
const val=(v,p)=>Array.isArray(v)?mix(v[0],v[1],p):v||0;
function reach(a,b,l1,l2,pole){const d=b.clone().sub(a);let L=Math.max(1,d.length());d.normalize();L=Math.min(l1+l2-.15,Math.max(Math.abs(l1-l2)+.5,L));const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),c=(l1*l1+L*L-l2*l2)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-c*c));const m=a.clone().addScaledVector(d,c).addScaledVector(p,h),e=a.clone().addScaledVector(d,L);return{m,e,h:V().crossVectors(p,d)}}
const tw0=(q,ax0)=>{const d=q.x*ax0.x+q.y*ax0.y+q.z*ax0.z,t=new T.Quaternion(ax0.x*d,ax0.y*d,ax0.z*d,q.w);if(t.length()<1e-4)return Q();t.normalize();if(t.w<0)t.set(-t.x,-t.y,-t.z,-t.w);return t};
const sdir=(a,b,p)=>{const q=Q().slerp(Q().setFromUnitVectors(a,b),p);return a.clone().applyQuaternion(q).normalize()};
const out={grip:{L:V(),R:V()},ax:{L:V(),R:V()},ankle:{L:V(),R:V()},hip:V(),fr:V(),up:V(),sh:V(),shin:V(),kneeL:V(),kneeR:V()};
// The two end positions are solved first. In between, bones rotate from one to the other, the way joints do.
function ends(k){k.E=null;const E=[];for(const p of k.m?[0,k.m[0],1]:[0,1]){const o={p,L:{},R:{}};solve(k,p,0,o);E.push(o)}k.E=E}
let sway=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function solve(k,p,time=0,cap=null){
 let lo,hi,lp=0;const live=!cap&&k.E&&!(k.gait||k.spin||k.ac||k.arc);if(live){const E=k.E,i=E.length>2&&p>E[1].p?1:0;lo=E[i];hi=E[i+1];lp=(p-lo.p)/(hi.p-lo.p)}
 const v=k.a.map((x,i)=>mix(x,k.b[i],p)),up=k.up||0,ph=time*2*Math.PI;if(k.gait)v[1]+=1.5*Math.cos(2*ph);
 const hip=V(v[0],v[1]+up,0),t=v[2]+(cap?0:sway),c=val(k.c,p),yq=k.rl?ax(V(0,1,0),-k.rl*rad):Q(),tq=a=>ax(Zx,-a*rad).multiply(yq);
 const Rp=tq(t-c*.6),R1=tq(t),R2=tq(t+c*.6),hd=k.hd?val(k.hd,p):Math.abs(t)>68?t+c*.6:t*.45+c*.8;
 if(live&&k.gl){const td=sdir(lo.R.th,hi.R.th,lp),sd=sdir(lo.R.sh,hi.R.sh,lp),o=J.thighR.clone().sub(J.pelvis).applyQuaternion(Rp);hip.set(v[6],v[7]+up+ANK,0).addScaledVector(sd,-rest.R.sh.length()).addScaledVector(td,-rest.R.th.length()).sub(o);hip.z=0}
 set('pelvis',hip,Rp);set('sp1',child('pelvis','sp1'),R1);set('spm',child('sp1','spm'),R1.clone().slerp(R2,.5));set('sp2',child('spm','sp2'),R2);
 set('neck',child('sp2','neck'),tq(mix(t+c*.6,hd,.5)));set('head',child('neck','head'),tq(hd));
 const fr=V(1,0,0).applyQuaternion(R2),u=V(0,1,0).applyQuaternion(R2),sh=child('sp2','armL').add(child('sp2','armR')).multiplyScalar(.5);const so=V(v[0]+OLDT*Math.sin(t*rad)+2.6*Math.cos(t*rad),v[1]+up+OLDT*Math.cos(t*rad)-2.6*Math.sin(t*rad),0),fit=(h,z)=>V(sh.x+(h.x-so.x)*ARMK,sh.y+(h.y-so.y)*ARMK,z*(TUR.z+(h.z*z-20.3)*ARMK));out.fr.copy(fr);out.up.copy(u);out.sh.copy(sh);out.hip.copy(hip);
 for(const s of'LR'){const z=s==='R'?1:-1,r=rest[s];
  // arm
  let H;const own=s==='L'&&k.H2;if(own)H=V(mix(k.H2[0][0],k.H2[1][0],p),mix(k.H2[0][1],k.H2[1][1],p)+up,mix(k.H2[0][2],k.H2[1][2],p));
  else if(k.r)H=k.r===2&&0?0:sh.clone().addScaledVector(fr,v[3]).addScaledVector(u,v[4]).add(V(0,0,z*v[5]));else H=V(v[3],v[4]+up,z*v[5]);
  if(k.ha&&!own){const c=V(so.x,so.y,z*20.3);H=arcTo(c,V(k.a[3],k.a[4]+up,z*k.a[5]),V(k.b[3],k.b[4]+up,z*k.b[5]),p)}
  if(k.m&&!own&&cap&&p===k.m[0])H=V(k.m[1],k.m[2]+up,z*k.m[3]);else if(k.m&&!own&&live){const M=k.m,w=p<M[0]?[k.a,M,p/M[0]]:[M,k.b,(p-M[0])/(1-M[0])],g=(x)=>x===M?V(M[1],M[2],z*M[3]):V(x[3],x[4],z*x[5]);H=V().lerpVectors(g(w[0]),g(w[1]),w[2])}
  const G=(s==='L'&&k.gL)||k.g,planted=G==='flat'||G==='wall'||G==='fist'&&!k.gait,fixed=planted||k.f0||k.r||k.rl;if(!fixed)H=fit(H,z);
  if(k.r===2){const a=V(8,-60,23),b=V(60,16,15),m=V().lerpVectors(a,b,p);H=sh.clone().add(V(m.x,m.y,z*m.z))}
  if(k.arc){const a=mix(6,172,p)*rad;H=sh.clone().add(V(5,-62*Math.cos(a),z*(21+60*Math.sin(a)-18*p)))}
  if(k.ac){const a=ph;H=sh.clone().add(V(61*Math.sin(a),-61*Math.cos(a),z*28))}
  if(k.gait){const cs=Math.cos(ph)*z;H=k.hold?V(hip.x+4,hip.y-13,z*28):V(hip.x+9-19*cs,hip.y-6+(cs<0?9:3)*Math.abs(cs),z*25)}
  const l2=r.lf+(planted?0:GRIP);
  set('clav'+s,child('sp2','clav'+s),R2);let a0=child('clav'+s,'arm'+s);const a00=a0.clone(),R2i=R2.clone().invert(),bl=live&&!own;if(cap)cap[s].off=H.clone().sub(a00);if(bl&&k.hg){const A=lo[s].off,C=hi[s].off;H=a00.clone().addScaledVector(sdir(A.clone().normalize(),C.clone().normalize(),lp),mix(A.length(),C.length(),lp))}if(bl&&k.bx)H.x+=k.bx*9.48*p*(1-p)**3;const dir=H.clone().sub(a0).normalize(),el=Math.max(0,dir.dot(u)+.25)*24*rad,pr=Math.max(-.6,dir.dot(fr))*9*rad;
  bone['clav'+s].q.copy(R2.clone().multiply(ax(V(1,0,0),-z*el)).multiply(ax(V(0,1,0),z*pr)));a0=child('clav'+s,'arm'+s);
  const d=H.clone().sub(a0),ep=s==='L'&&k.epL||k.ep,eo=val(k.eo,p);let pole=ep?V(ep[0],ep[1],s==='L'&&k.epL?ep[2]:z*ep[2]):V(d.y,-d.x,0).normalize().multiplyScalar(1-eo).add(V(0,0,z*eo));
  const hint=!own&&(k.m&&cap&&p===k.m[0]?V(k.m[4],k.m[5]+up,z*k.m[6]):p===0&&cap&&k.ea?V(k.ea[0],k.ea[1]+up,z*k.ea[2]):p===1&&cap&&k.eb?V(k.eb[0],k.eb[1]+up,z*k.eb[2]):null);if(hint)pole=(fixed?hint:fit(hint,z)).sub(a0);
  if(bl)pole=sdir(lo[s].u,hi[s].u,lp).applyQuaternion(R2);
  const e=reach(a0,H,r.lu,l2,pole);if(bl&&k.fk){const fw=sdir(lo[s].f,hi[s].f,lp).applyQuaternion(R2);e.m=a0.clone().addScaledVector(pole,r.lu);e.e=e.m.clone().addScaledVector(fw,l2);e.h=sdir(lo[s].h,hi[s].h,lp).applyQuaternion(R2)}
  if(cap){cap[s].u=e.m.clone().sub(a0).normalize().applyQuaternion(R2i);cap[s].f=e.e.clone().sub(e.m).normalize().applyQuaternion(R2i);cap[s].h=e.h.clone().normalize().applyQuaternion(R2i)}
  const ud=e.m.clone().sub(a0),fd=e.e.clone().sub(e.m);
  const qa=rot(ud,e.h,r.u,r.h),qf=rot(fd,e.h,r.f,r.h);{const rel=R2i.clone().multiply(qa),sw=Q().setFromUnitVectors(r.un,r.un.clone().applyQuaternion(rel));set('arm'+s,a0,R2.clone().multiply(sw).multiply(Q().slerp(tw0(sw.clone().invert().multiply(rel),r.un),.3)))}set('armB'+s,a0,qa);set('farm'+s,e.m,qf);
  const fx=V().crossVectors(e.h,fd).normalize(),gv=q=>q==='p'?V(0,0,-z):q==='s'?V(0,0,z):q==='x'?V(1,0,0):q==='y'?V(0,1,0):fx.clone();
  let hd0=fd.clone(),gg=gv(G);if(k.g2)gg=gv(G).lerp(gv(k.g2),p).add(V(.25,.6*Math.sin(p*Math.PI),0));if(G==='flat'){hd0=V(1,0,0);gg=V(0,0,-z)}if(G==='wall'){hd0=V(0,1,0);gg=V(0,0,-z)}if(G==='fist'&&!k.gait)gg=V(0,1,0);
  const qh=rot(hd0,gg,r.dh,r.g),wr=e.m.clone().addScaledVector(fd.clone().normalize(),r.lf);
  set('tw'+s,child('farm'+s,'tw'+s),qf.clone().slerp(rot(fd,gg,r.dh,r.g).multiply(rot(r.dh,r.g,r.f,r.h)),.0));
  // share the wrist's twist with the lower forearm
  {const rel=qh.clone().multiply(qf.clone().invert()),fa=fd.clone().normalize(),pj=V(rel.x,rel.y,rel.z).dot(fa),tw=new T.Quaternion(fa.x*pj,fa.y*pj,fa.z*pj,rel.w);if(tw.length()>1e-4){tw.normalize();if(tw.w<0)tw.set(-tw.x,-tw.y,-tw.z,-tw.w);bone['tw'+s].q.copy(Q().slerp(tw,.85).multiply(qf))}}
  set('hand'+s,wr,qh);
  const cl=G==='flat'||G==='wall'?[-4,-8,-10]:G==='open'?[10,26,38]:[62,150,205],cu=r.cx;
  for(let i=1;i<6;i++)for(let j=1;j<4;j++){const n='f'+i+j+s,par=j===1?'hand'+s:'f'+i+(j-1)+s;let q;
   if(i===1){const td=J['f12'+s].clone().sub(J['f11'+s]).normalize(),tg=cl[0]>50;q=tg?ax(V().crossVectors(td,r.n).normalize(),[30,38,46][j-1]*rad).premultiply(ax(r.dh,0)):Q()}else q=ax(cu,cl[j-1]*rad);
   set(n,child(par,n),qh.clone().multiply(q))}
  out.grip[s].copy(planted?wr:r.dh.clone().multiplyScalar(GRIP).addScaledVector(r.n,2.4).applyQuaternion(qh).add(wr));out.ax[s].copy(r.g).applyQuaternion(qh);
  // leg
  let F,fa=k.fa&&val(k.fa,p);if(s==='L'&&k.F2){F=V(mix(k.F2[0][0],k.F2[1][0],p),mix(k.F2[0][1],k.F2[1][1],p),mix(k.F2[0][2],k.F2[1][2],p));fa=k.fa2&&val(k.fa2,p)}else F=k.la?arcTo(V(k.la[0],k.la[1],z*9),V(k.a[6],k.a[7],z*k.a[8]),V(k.b[6],k.b[7],z*k.b[8]),p):V(v[6],v[7],z*v[8]);
  if(k.step&&z<0){F.y+=9*Math.sin(Math.PI*p)}
  if(k.gait){const a=ph+(z<0?Math.PI:0),lift=Math.max(0,-Math.sin(a));F=V(hip.x+k.gait*Math.cos(a)-2,8+11*lift,z*9);fa=Math.cos(a)>0?14*Math.cos(a)*(1-lift):-42*Math.max(-Math.cos(a)*.8,lift*.9);if(fa<0)F.y+=-fa*.22*(1-lift)}
  if(k.spin){const a=-ph+(z<0?Math.PI:0);F=V(k.cr[0]+k.spin*Math.cos(a),k.cr[1]+k.spin*Math.sin(a),z*9);fa=-12}
  F.y+=up+(k.spin?0:ANK);const h0=child('pelvis','thigh'+s),ld=F.clone().sub(h0).normalize(),kp=k.kp?V(...k.kp):V(-ld.y,ld.x,0).add(V(0,0,z*val(k.ko,p)));
  const l=reach(h0,F,r.th.length(),r.sh.length(),kp),td=l.m.clone().sub(h0),sd=l.e.clone().sub(l.m);if(cap){cap[s].th=td.clone().normalize();cap[s].sh=sd.clone().normalize()}{const qt=rot(td,l.h,r.th,V(0,0,-1)),rel=Rp.clone().invert().multiply(qt),sw=Q().setFromUnitVectors(r.tn,r.tn.clone().applyQuaternion(rel));set('thigh'+s,h0,Rp.clone().multiply(sw).multiply(Q().slerp(tw0(sw.clone().invert().multiply(rel),r.tn),.3)));set('thighB'+s,h0,qt)}set('shin'+s,l.m,rot(sd,l.h,r.sh,V(0,0,-1)));
  if(fa==null)fa=F.y-up<=12+ANK&&!k.f0?0:Math.atan2(sd.x,-sd.y)/rad-(k.f0?28:8);
  const yaw=(k.yaw||0)+val(k.ko,p)*16,qf2=k.fp?Rp.clone():ax(Zx,fa*rad).multiply(ax(V(0,1,0),-z*yaw*rad));set('foot'+s,l.e,qf2);
  set('toe'+s,child('foot'+s,'toe'+s),fa<0&&fa>-75&&!k.f0&&!k.spin?ax(V(0,1,0),-z*yaw*rad):qf2);out.ankle[s].copy(l.e);out['knee'+s].copy(l.m);if(z>0)out.shin.copy(sd).normalize()}
}

// ---------- Scene ----------
const TH=['chest','abs','back','delF','delR','bi','tri','quad','ham','glute','calf','add','abd'],MAP={shoulder:['delF','delR'],rear:['delR']};
let pool,floor,ren,scene,cam,body,geo,tex,uni={uT:{value:null},uN:{value:1},uK:{value:0},uG:{value:0},uC:{value:0},uB:{value:0}},act=new Float32Array(13),gear,dyn=[],cur,key,key1,rig,W=0,Hh=0,yaw=0,frame0={c:V(),r:90},ok=false,mats;
const lin=h=>new T.Color(h).convertSRGBToLinear();
// A photo studio built in code: a dark room, a softbox overhead, a strip box at each side and a warm panel in front. Metal and rubber reflect it.
function studio(){
 const room=new T.Scene(),flat=(c,k,side)=>new T.MeshBasicMaterial({color:lin(c).multiplyScalar(k),side:side||T.FrontSide}),panel=(w,h,c,k,x,y,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),flat(c,k));o.position.set(x,y,z);o.lookAt(0,0,0);room.add(o)};
 room.add(new T.Mesh(new T.BoxGeometry(24,18,24),flat('#4a4b4e',1,T.BackSide)));
 panel(10,8,'#ffffff',4.2,0,8,0);panel(2,12,'#ffffff',4.5,-3,1,-10);panel(2,12,'#ffffff',4.5,-3,1,10);panel(9,6,'#ffe2c2',1.5,11,1,2);panel(20,20,'#8d8a86',.5,0,-8,0);
 const pm=new T.PMREMGenerator(ren),t=pm.fromScene(room,.025).texture;pm.dispose();room.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});return t}
// Contact shadows: a camera under the floor sees how close things come to it. That picture is blurred and laid on the floor.
const CS=384,SPAN=340,CH=40;let ct;
function contactInit(){
 const rt=()=>new T.WebGLRenderTarget(CS,CS,{depthBuffer:true}),a=rt(),b=rt();
 const view=new T.OrthographicCamera(-SPAN/2,SPAN/2,SPAN/2,-SPAN/2,0,CH);view.rotation.x=Math.PI/2;
 const depth=skinning=>{const m=new T.MeshBasicMaterial({side:T.DoubleSide,skinning});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor=vec4(0.,0.,0.,pow(1.-gl_FragCoord.z,1.7));')};return m};
 const vs='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const blur=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){float a=texture2D(t,v).a*.2;for(int i=1;i<5;i++){float w=i<2?.175:i<3?.12:i<4?.07:.035;a+=(texture2D(t,v+d*float(i)).a+texture2D(t,v-d*float(i)).a)*w;}gl_FragColor=vec4(0.,0.,0.,a);}',depthTest:false,depthWrite:false});
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),blur),qs=new T.Scene();quad.frustumCulled=false;qs.add(quad);
 const plane=new T.Mesh(new T.PlaneGeometry(SPAN,SPAN),new T.ShaderMaterial({uniforms:{t:{value:a.texture},k:{value:.9}},vertexShader:vs,fragmentShader:'uniform sampler2D t;uniform float k;varying vec2 v;void main(){gl_FragColor=vec4(0.,0.,0.,texture2D(t,v).a*k*smoothstep(.5,.36,length(v-.5)));}',transparent:true,depthWrite:false,side:T.DoubleSide}));
 plane.rotation.x=Math.PI/2;plane.renderOrder=1;scene.add(plane);
 ct={a,b,view,blur,qs,qc:new T.OrthographicCamera(-1,1,1,-1,0,1),plane,skin:depth(true),solid:depth(false),mats:new Map(),stale:true,n:0}}
function contact(){
 ct.plane.visible=pool.visible=floor.visible;if(!floor.visible||(!ct.stale&&tickN%(tier>1?4:2)!==1))return;ct.stale=false;
 // With a mat down, the shadows belong on top of it.
 const mat=gear.children.find(o=>o.userData.mat),y=mat?1.7:.12,x=bone.pelvis.p.x;ct.view.position.set(x,y-.1,0);ct.plane.position.set(x,y,0);
 const hidden=[floor,pool,ct.plane,mat,flock].filter(o=>o&&o.visible);hidden.forEach(o=>o.visible=false);
 scene.traverse(o=>{if(o.isMesh&&o.visible){ct.mats.set(o,o.material);o.material=o.isSkinnedMesh?ct.skin:ct.solid}});
 ren.shadowMap.autoUpdate=false;ren.setRenderTarget(ct.a);ren.render(scene,ct.view);
 ct.mats.forEach((m,o)=>o.material=m);ct.mats.clear();hidden.forEach(o=>o.visible=true);
 for(const r of[2.6,1.1])for(const[from,to,dx,dy]of[[ct.a,ct.b,r,0],[ct.b,ct.a,0,r]]){ct.blur.uniforms.t.value=from.texture;ct.blur.uniforms.d.value.set(dx/CS,dy/CS);ren.setRenderTarget(to);ren.render(ct.qs,ct.qc)}
 ren.setRenderTarget(null)}
// How long a muscle is right now, measured along five points carried by the bones it is attached to.
let parts,PT,tense=1;
const span=p=>{let L=0,a=null;for(const[v,w]of p.line){const x=V();for(const[b,k]of w)x.addScaledVector(v.clone().sub(J[b]).applyQuaternion(bone[b].q).add(bone[b].p),k);if(a)L+=a.distanceTo(x);a=x}return L};
// Which muscles light up for each name used in the exercise list, and how strongly.
const FIRE={chest:[['chest',1]],abs:[['abs',1],['obl',.6],['ser',.35]],back:[['lat',1],['trap',.8],['rot',.7],['ere',.45]],delF:[['delF',1],['delM',.7]],delR:[['delR',1],['delM',.7],['trap',.35]],bi:[['bi',1],['brs',.8],['fore',.3]],tri:[['tri',1]],quad:[['quad',1]],ham:[['ham',1]],glute:[['glute',1],['gmed',.6]],calf:[['calf',1],['sol',.8]],add:[['add',1],['sar',.4]],abd:[['gmed',1]]};
let fT=0;
function flex(map){const g={},now=performance.now(),dt=now-fT;fT=now;TH.forEach((t,i)=>{if(act[i])for(const[n,k]of FIRE[t])g[n]=Math.max(g[n]||0,act[i]*k)});const d=PT.image.data;
 parts.forEach((p,i)=>{let sh=0;if(p.len){const L=span(p),r=Math.min(1.5,Math.max(.6,L/p.len));sh=1/Math.sqrt(r)-1;
  // Shortening under load burns brighter than lowering it.
  if(dt>0&&dt<120&&p.k===key){const v=(p.L-L)/p.len/dt*1000,to=Math.max(0,Math.min(1,.45+v*2.2));p.e+=(to-p.e)*Math.min(1,dt/140)}else p.e=.6;p.L=L;p.k=key}const on=g[p.g]||0,T1=map?1:Math.min(1.12,.6+Math.max(-.1,sh)*1.5+(p.e||0)*.42);
  // Shorter means thicker, as in life: the volume stays about the same. A muscle that is working swells a little more.
  d[i*4]=on*T1;d[i*4+1]=Math.max(-.7,Math.min(1.7,sh*Math.min(3.4,p.ns/40)*1.5))+(map?0:on*(.14+(p.e||0)*.2));d[i*4+2]=p.ns});PT.needsUpdate=true}
// The glow: only the lit fibres are drawn again, small, then blurred and added on top.
let gw,lastK,tile=null;const gws={};function glowInit(){const rt=()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',qs=new T.Scene(),bl=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector2()}},vertexShader:vs,fragmentShader:'uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 a=texture2D(t,v).rgb*.196;for(int i=1;i<5;i++){float w=i<2?.175:i<3?.121:i<4?.065:.041;a+=(texture2D(t,v+d*float(i)).rgb+texture2D(t,v-d*float(i)).rgb)*w;}gl_FragColor=vec4(a,1.);}',depthTest:false,depthWrite:false,blending:T.NoBlending}),
  ad=new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null},k:{value:.95}},vertexShader:vs,fragmentShader:'uniform sampler2D a,b;uniform float k;varying vec2 v;void main(){vec3 c=(texture2D(a,v).rgb*.55+texture2D(b,v).rgb*1.15)*k;c=1.-exp(-c);gl_FragColor=vec4(c,max(c.b,c.g)*.55);}',transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcColorFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor}),q=new T.Mesh(new T.PlaneGeometry(2,2),bl);q.frustumCulled=false;qs.add(q);
 gw={a:rt(),b:rt(),c:rt(),d:rt(),qs,q,bl,ad,cam:new T.Camera(),blk:new T.MeshBasicMaterial({color:0}),m:new Map(),w:0,h:0}}
function glow(fresh){const g=tile?'tile':'main';gw=gws[g];if(!gw){glowInit();gws[g]=gw}const s=tile?{x:tile[0],y:tile[1]}:ren.getSize(new T.Vector2()),q=tile?2:3,w=Math.max(8,s.x/q|0),h=Math.max(8,s.y/q|0);if(gw.w!==w||gw.h!==h){gw.w=w;gw.h=h;gw.a.setSize(w,h);gw.b.setSize(w,h);gw.c.setSize(w>>2,h>>2);gw.d.setSize(w>>2,h>>2)}
 if(fresh){const hid=[floor,ct.plane,pool].filter(o=>o.visible);hid.forEach(o=>o.visible=false);scene.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh){gw.m.set(o,o.material);o.material=gw.blk}});
 const cc=ren.getClearColor(new T.Color()).clone(),ca=ren.getClearAlpha(),tm=ren.toneMapping;ren.setClearColor(0,1);ren.toneMapping=T.NoToneMapping;ren.shadowMap.autoUpdate=false;uni.uK.value=1;ren.setRenderTarget(gw.a);ren.render(scene,cam);uni.uK.value=0;
 gw.m.forEach((m,o)=>o.material=m);gw.m.clear();hid.forEach(o=>o.visible=true);
 const pass=(from,to,dx,dy)=>{gw.q.material=gw.bl;gw.bl.uniforms.t.value=from.texture;gw.bl.uniforms.d.value.set(dx,dy);ren.setRenderTarget(to);ren.render(gw.qs,gw.cam)};
 pass(gw.a,gw.b,1.2/w,0);pass(gw.b,gw.a,0,1.2/h);pass(gw.a,gw.c,2.6/w,0);pass(gw.c,gw.d,0,4.2/h);pass(gw.d,gw.c,4.2/w,0);pass(gw.c,gw.d,0,7/h);pass(gw.d,gw.c,7/w,0);
 ren.setRenderTarget(null);ren.setClearColor(cc,ca);ren.toneMapping=tm;ren.shadowMap.autoUpdate=true}
 const ac=ren.autoClear,tm=ren.toneMapping;ren.toneMapping=T.NoToneMapping;ren.autoClear=false;gw.q.material=gw.ad;gw.ad.uniforms.a.value=gw.a.texture;gw.ad.uniforms.b.value=gw.c.texture;ren.render(gw.qs,gw.cam);ren.autoClear=ac;ren.toneMapping=tm}
// The lights turn with the camera, so the outline stays separated from the page colour at any angle.
function render(){rig.rotation.y=Math.atan2(cam.position.x,cam.position.z);{const s=performance.now()/1000%1000;uni.uC.value=s;uni.uB.value=calm?0:.5+.5*Math.sin(s*1.75)+.12*Math.sin(s*3.5);sway=calm?0:.45*Math.sin(s*.83)+.25*Math.sin(s*1.37+1)}flex(uni.uG.value);if(tile)pool.material.uniforms.r.value.set(...tile);else ren.getDrawingBufferSize(pool.material.uniforms.r.value);contact();ren.shadowMap.autoUpdate=tickN%(tier>1?4:2)===0||key!==lastK;const fresh=tier<2||tickN%2===0||key!==lastK;tickN++;lastK=key;ren.render(scene,cam);glow(fresh)}
// Quality steps. Each has a budget of pixels to draw, so a big stage on a sharp screen costs no more than a phone.
// If 24 frames in a row average slower than about 48 a second, it moves one step down and stays there for the visit.
const STEPS=[1.25e6,8e5,5e5,3.6e5];let tickN=0,tier=0,last=0,sum=0,count=0,lastF=-9;
try{tier=Math.min(3,+sessionStorage.getItem('afit-q')||0)}catch{}
const sharp=(w,h)=>Math.max(.75,Math.round(Math.min(2,window.devicePixelRatio||1,Math.sqrt(STEPS[tier]/(w*h)))*8)/8);
function watch(){const t=performance.now(),d=Math.min(400,t-last),next=Fig3D.f===lastF+1;last=t;lastF=Fig3D.f;if(!next){sum=count=0;return}if(++count<5)return;sum+=d;if(count<28)return;const avg=sum/24;sum=count=0;if(tier<3&&avg>21){tier=Math.min(3,tier+(avg>45?2:1));try{sessionStorage.setItem('afit-q',tier)}catch{}}}
// Fine diagonal grooves for the grip of a bar.
function knurlMap(rx,ry){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,32,32);x.strokeStyle='#000';x.lineWidth=5;for(const d of[-32,0,32]){x.beginPath();x.moveTo(d,0);x.lineTo(d+32,32);x.moveTo(d+32,0);x.lineTo(d,32);x.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
function init(){
 ren=new T.WebGLRenderer({antialias:tier<2,alpha:true,powerPreference:'high-performance'});ren.debug.checkShaderErrors=false;ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=.95;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
 scene=new T.Scene();cam=new T.PerspectiveCamera(27,1.3,10,3000);const env=studio();scene.environment=env;
 scene.add(new T.HemisphereLight('#ffffff','#9a948c',.12));rig=new T.Group();scene.add(rig);
 const lamp=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);rig.add(l);return l};
 key1=lamp('#ffedd8',1.45,60,400,105);key1.castShadow=true;key1.shadow.mapSize.set(1024,1024);Object.assign(key1.shadow.camera,{left:-170,right:170,top:230,bottom:-110,near:50,far:800});key1.shadow.bias=-.0006;key1.shadow.normalBias=.8;key1.shadow.radius=9;
 lamp('#e4e9ee',.22,-230,90,200);lamp('#ffffff',1.15,-240,170,-170);lamp('#f2f6ff',.75,250,140,-190);
 const fl=new T.Mesh(new T.CircleGeometry(300,48),new T.ShadowMaterial({opacity:.085,depthWrite:false}));fl.material.onBeforeCompile=q=>{q.vertexShader='varying vec2 vF;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=uv-.5;');q.fragmentShader='varying vec2 vF;\n'+q.fragmentShader.replace('#include <fog_fragment>','#include <fog_fragment>\ngl_FragColor.a*=smoothstep(.5,.22,length(vF));')};fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;scene.add(fl);floor=fl;pool=new T.Mesh(new T.PlaneGeometry(420,420),new T.ShaderMaterial({uniforms:{r:{value:new T.Vector2(1,1)}},vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec2 r;varying vec2 v;void main(){vec2 e=gl_FragCoord.xy/r*2.-1.;e.y=min(e.y,0.);float d=length(v)*2.;float a=pow(max(0.,1.-d),1.8)*(1.-smoothstep(.3,1.,length(e)));gl_FragColor=vec4(vec3(.1,.27,.42)*a,a*.5);}',transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}));pool.rotation.x=-Math.PI/2;pool.position.y=-.05;pool.renderOrder=-1;scene.add(pool);contactInit();
 // Every muscle is its own mesh, from a real man's anatomy. Each vertex knows its place across (q.xy) and along (q.z) its muscle's fibres.
 {const h=tex.h,at=(k,A)=>new A(tex.b,tex.o+h.lay[k][0],h.lay[k][1]),nv=h.v;geo=new T.BufferGeometry();const sk=(k,A,n,sc)=>{const a=at(k,A),o=new Float32Array(nv*n);for(let i=0;i<nv;i++)for(let c=0;c<n;c++)o[i*n+c]=a[i*4+c]*sc;return new T.BufferAttribute(o,n)};
 geo.setAttribute('position',sk('p',Int16Array,3,.01));geo.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(at('n',Int8Array),4),3,0,true));geo.setAttribute('fq',sk('q',Int16Array,3,1));{const a=geo.attributes.fq.array;for(let i=0;i<a.length;i+=3){a[i]/=200;a[i+1]/=200;a[i+2]/=32000}}
 geo.setAttribute('fm',new T.BufferAttribute(at('m',Uint8Array),4));geo.setAttribute('skinIndex',new T.BufferAttribute(at('s',Uint8Array),4));geo.setAttribute('skinWeight',new T.BufferAttribute(at('w',Uint8Array),4,true));geo.setIndex(new T.BufferAttribute(at('i',nv<65536?Uint16Array:Uint32Array),1));
 parts=h.parts.map(p=>({g:p.g,ns:p.ns,line:p.line.map(([v,w])=>[V(...v),w.map(([b,k])=>[B.bones[b],k])]),len:0,a:0,b:0}));}
 PT=new T.DataTexture(new Float32Array(parts.length*4),parts.length,1,T.RGBAFormat,T.FloatType);uni.uT.value=PT;uni.uN.value=parts.length;
 const bones=B.bones.map(()=>new T.Bone()),root=new T.Group();bones.forEach(b=>root.add(b));const inv=B.bones.map(n=>new T.Matrix4().makeTranslation(-J[n].x,-J[n].y,-J[n].z));B.bones.forEach((n,i)=>bone[n].o=bones[i]);
 B.bones.forEach(n=>{bone[n].p.copy(J[n]);bone[n].q.set(0,0,0,1)});for(const p of parts)p.len=span(p);
 const flesh=new T.MeshStandardMaterial({color:'#ffffff',roughness:.5,metalness:0,skinning:true,envMap:env,envMapIntensity:.7});flesh.extensions={derivatives:true};
 flesh.onBeforeCompile=q=>{Object.assign(q.uniforms,uni);
  q.vertexShader='attribute vec3 fq;attribute vec4 fm;uniform sampler2D uT;uniform float uN;uniform float uB;varying vec3 vQ;varying vec3 vM;varying vec2 vS;varying float vB;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec4 pt=texture2D(uT,vec2((fm.x+.5)/uN,.5));vQ=fq;vM=vec3(fm.y,fm.z,fm.x);vS=pt.xz;float belly=pow(max(0.,sin(3.14159*clamp(fq.z*.92+.02,0.,1.))),1.3);vB=pt.y*belly;
 transformed+=objectNormal*vB;{float up=smoothstep(104.,126.,position.y)*smoothstep(150.,140.,position.y)*smoothstep(26.,16.,abs(position.z));transformed+=vec3(.55,.35,sign(position.z)*.3)*uB*up*(fm.z<1.5||fm.y>26.5?1.:0.);}`);
  q.fragmentShader='uniform float uK;uniform float uG;uniform float uC;varying vec3 vQ;varying vec3 vM;varying vec2 vS;varying float vB;float gGl;vec3 gE;float h1(float n){return fract(sin(n*127.1)*43758.5453);}\n'+q.fragmentShader.replace('#include <map_fragment>',`
 float on=vS.x,k=vM.x,t=vQ.z,ln=0.,fib=0.,hs=0.;vec3 col;gE=vec3(0.);gGl=0.;
 float ten=smoothstep(.1,.0,t)+smoothstep(.9,1.,t);
 if(vM.y<1.5){
  float a=atan(vQ.y,vQ.x),n=vS.y*(vM.y<.5?1./6.28318:1.),s=a*n;s+=.5*sin(t*7.+a*3.)+.25*sin(t*17.+a*9.);
  float w=max(length(vec2(dFdx(a),dFdy(a)))*n,1e-4);if(w>n*.5)w=1.;
  float f1=abs(fract(s)-.5)*2.,f2=abs(fract(s/6.+.13)-.5)*2.;float k1=1.-smoothstep(.22,.6,w),k2=1.-smoothstep(.25,.7,w/6.);
  fib=mix(.62,1.-f1*f1*f1,k1);float bun=1.0-pow(f2,5.0);bun=mix(0.80,bun,k2);hs=fib*0.35*(1.-smoothstep(.12,.4,w))+bun*1.1*(1.-smoothstep(.12,.45,w/6.));ln=fib*bun;
  float id=floor(s),rn1=h1(id+vM.z*17.),rn2=h1(id*1.7+vM.z*5.);
  float run=fract(t*(1.4+rn2*1.3)-uC*(.16+.22*rn1)+rn1*7.),dash=smoothstep(.0,.05,run)*smoothstep(.05+.22*rn2,.03,run)*step(.45,rn1)*(1.-f1*f1)*k1;
  vec3 rest=mix(vec3(.007,.013,.024),vec3(.066,.1,.148),ln);vec3 td=mix(vec3(.03,.045,.066),vec3(.12,.16,.21),ln);
  col=mix(rest,td,ten*.75);vec3 lit=mix(vec3(.02,.16,.27),vec3(.24,.68,.82),ln);col=mix(col,mix(lit,td*2.2,ten*.45),min(1.,on*1.2));
  gE=(mix(vec3(.0,.06,.14),vec3(.2,.72,.86),ln*ln*ln)*(1.-ten*.6)*on*sqrt(on)*(.8+.45*smoothstep(.0,.5,min(t,1.-t)))+vec3(.85,1.,1.)*dash*on*1.7*(1.-ten));gGl=on;
 }else if(k>28.5){col=vec3(.012,.018,.028);}
 else if(k>27.5){float s=vQ.x;col=vec3(.01,.017,.027);}
 else col=vec3(.05,.07,.1);
 diffuseColor.rgb=col;`).replace('#include <normal_fragment_maps>',`
 {vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(hs),hy=dFdy(hs);float am=.035;vec3 c1=cross(dy,normal),c2=cross(normal,dx);float det=dot(dx,c1);vec3 gr=sign(det)*(clamp(hx,-1.,1.)*c1+clamp(hy,-1.,1.)*c2);normal=normalize(abs(det)*normal-am*gr);}
 {float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);gE+=vec3(.05,.2,.36)*fr*(.8+on*1.5);}`).replace('#include <emissivemap_fragment>','').replace('vec3 outgoingLight =','totalEmissiveRadiance+=gE;vec3 outgoingLight =').replace('#include <dithering_fragment>','if(uK>.5)gl_FragColor=vec4(gE*(.35+gGl),1.);')};
 body=new T.SkinnedMesh(geo,flesh);body.frustumCulled=false;body.castShadow=body.receiveShadow=true;scene.add(root);scene.add(body);body.bind(new T.Skeleton(bones,inv),new T.Matrix4());
 const M=(c,r,me,k=1)=>new T.MeshStandardMaterial({color:lin(c),roughness:r,metalness:me,envMap:env,envMapIntensity:k});
 // Bumper plates are rubber, with a paler ring moulded into each face.
 const bump=c=>{const m=M(c,.48,0,.7);m.userData.ring=M('#'+new T.Color(c).lerp(new T.Color('#ffffff'),.17).getHexString(),.42,0,.7);return m};
 const knurl=(rx,ry)=>{const m=M('#c6cbd1',.42,1,1.1);m.bumpMap=knurlMap(rx,ry);m.bumpScale=.09;return m};
 mats={pad:M('#24272b',.4,0,.8),steel:M('#d3d7db',.24,1,1.15),knurl:knurl(12,48),grip:knurl(12,13),bumpA:bump('#b01a10'),bumpB:bump('#1746a0'),bumpC:bump('#dc9f05'),bumpD:bump('#11734a'),iron:M('#34363a',.44,.65),pink:M('#43484e',.4,.6),sun:M('#ffc64d',.5,.1),mat:M('#0f2c47',.85,0,.5),rub:M('#1d2023',.62,0,.6)};ok=true}
const add=(g,m,p=gear)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const yv=V(0,1,0);
const rod=(r,m,p)=>add(new T.CylinderGeometry(r,r,1,18),m,p),put=(o,a,b)=>{const d=b.clone().sub(a),l=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.set(1,Math.max(.01,l),1);o.quaternion.setFromUnitVectors(yv,d.normalize())};
const still=(a,b,r,m)=>{const o=rod(r,m);put(o,a,b);return o};
function rbox(w,h,d,r){const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,Math.PI/2);s.absarc(-x,y,r,Math.PI/2,Math.PI);s.absarc(-x,-y,r,Math.PI,Math.PI*1.5);s.absarc(x,-y,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:d-2,bevelEnabled:true,bevelSize:1,bevelThickness:1,bevelSegments:3,curveSegments:6});g.translate(0,0,-(d-2)/2);return g}
// A real plate shape: raised rim, sunken face and a hub. Each ring is doubled so the edges stay crisp.
const plateGeo=(R,w)=>{const a=w/2,b=a*.45,p=[[2.4,-a],[6.2,-a],[6.8,-b],[R*.79,-b],[R*.85,-a],[R*.97,-a],[R,-a*.8],[R,a*.8],[R*.97,a],[R*.85,a],[R*.79,b],[6.8,b],[6.2,a],[2.4,a]];return lathe(p)};
const lathe=p=>new T.LatheGeometry(p.flatMap(q=>[new T.Vector2(...q),new T.Vector2(...q)]),56);
let FILM=false,ring=[],flock;
// A plate with its steel hub insert and, on bumpers, the moulded ring on both faces.
function plate(R,w,m,g){const p=add(plateGeo(R,w),m,g),a=w/2,b=a*.45,r=R*.54,q=R*.64;
 for(const s of[1,-1]){const face=pts=>lathe(s>0?pts:pts.map(([x,y])=>[x,-y]).reverse());add(face([[5.9,a],[5.5,a+.3],[1.35,a+.3]]),mats.steel,p);if(m.userData.ring)add(face([[q,b],[q-.35,b+.3],[r+.35,b+.3],[r,b]]),m.userData.ring,p)}return p}
// Knurled sleeves over the parts of a bar that hands hold.
function knurl(g,r,len,y,m){const c=add(new T.CylinderGeometry(r,r,len,20,1,true),m,g);c.position.y=y;return c}
function barbell(big,len=172){const g=new T.Group();gear.add(g);if(FILM)len=196;const b=add(new T.CylinderGeometry(1.4,1.4,len,16),mats.steel,g);b.rotation.x=Math.PI/2;{const n=len>150?34:24;for(const s of[1,-1])knurl(b,1.46,n,s*(n/2+7),mats.knurl)}const L=FILM?[[62,22.5,6,mats.bumpA],[69,22.5,5.4,mats.bumpB],[75.5,22.5,5,mats.bumpC],[81.500,22.5,4.6,mats.bumpD]]:[[len/2-22,big?22.5:16.5,4.6,mats.bumpA],[len/2-16.800,big?17:12.5,3.6,mats.bumpB]];
 for(const s of[1,-1]){for(const z of FILM?[57]:[len/2-13]){const c=add(new T.CylinderGeometry(3,3,4,24),mats.steel,g);c.rotation.x=Math.PI/2;c.position.z=s*z}if(FILM){const v=add(new T.CylinderGeometry(2.3,2.3,38,20),mats.steel,g);v.rotation.x=Math.PI/2;v.position.z=s*79}L.forEach(([z,r,w,m],i)=>{const p=plate(r,w,m,g);p.rotation.x=Math.PI/2;p.position.z=s*z;if(FILM)ring.push([p,s,z,i])})}return g}
function dumbbell(){const g=new T.Group();gear.add(g);add(new T.CylinderGeometry(1.6,1.6,14,14),mats.steel,g);knurl(g,1.66,9,0,mats.grip);for(const s of[1,-1]){const h=add(new T.CylinderGeometry(5.6,5.6,7,6),mats.iron,g);h.position.y=s*9.500;const c=add(new T.CylinderGeometry(3.6,3.6,.8,20),mats.pink,g);c.position.y=s*13.300}return g}
function build(e,k){
 ring=[];ct.stale=true;if(gear){scene.remove(gear);gear.traverse(o=>o.geometry&&o.geometry.dispose())}gear=new T.Group();scene.add(gear);dyn=[];const q=k.q||[],mid=()=>out.grip.L.clone().add(out.grip.R).multiplyScalar(.5),cabs=q.filter(x=>x[0]==='cab');
 for(const x of q){const[t,a,b,c,d,w,zc=0]=x;
  if(t==='pad'){const l=Math.hypot(c-a,d-b),o=add(rbox(l,8,w||30,3),mats.pad);o.position.set((a+c)/2,(b+d)/2,zc);o.rotation.z=Math.atan2(d-b,c-a);
   const flat=Math.abs(d-b)<Math.abs(c-a)*1.2;if(flat)for(const f of l>50?[.2,.8]:[.5]){const X=mix(a,c,f),Y=mix(b,d,f)-4;still(V(X,1.5,zc),V(X,Y,zc),2.4,mats.steel);still(V(X,2,zc-(w||30)*.55),V(X,2,zc+(w||30)*.55),2,mats.rub)}else{const lo=b<d?[a,b]:[c,d],hi=b<d?[c,d]:[a,b];still(V(lo[0]-5,lo[1]-6,0),V(mix(lo[0],hi[0],.6)-5,mix(lo[1],hi[1],.6),0),2,mats.steel)}}
  if(t==='mat'){const o=add(rbox(b-a,1.2,74,.5),mats.mat);o.position.set((a+b)/2,.35,0);o.userData.mat=1}
  if(t==='step'){const o=add(rbox(30,b,70,2),mats.rub);o.position.set(a+13,b/2,0)}
  if(t==='roller'||t==='heel'){const o=rod(t==='heel'?4:5,mats.pad);put(o,V(a,b,-26),V(a,b,26));still(V(a+(t==='heel'?-6:6),1,-28),V(a,b,-28),1.8,mats.steel);still(V(a+(t==='heel'?-6:6),1,28),V(a,b,28),1.8,mats.steel)}
  if(t==='foot'){const o=add(rbox(5,30,44,2),mats.rub);o.position.set(a+4,b,0);o.rotation.z=-.45;still(V(a+8,1,0),V(a+6,b,0),2.4,mats.steel)}
  if(t==='pole'){still(V(a,0,b),V(a,200,b),2.6,mats.steel);still(V(a-20,1.5,b),V(a+20,1.5,b),2.4,mats.rub)}
  if(t==='wall'){const o=add(rbox(5,200,110,2),mats.mat);o.position.set(a+2.5,100,0)}
  if(t==='cab'){const n=cabs.indexOf(x),l=rod(.45,mats.steel),two=cabs.length>1,side=c>0?'R':'L',an=V(a,b,c);const pu=add(new T.CylinderGeometry(5,5,3,24),mats.iron);pu.rotation.x=Math.PI/2;pu.position.copy(an);const tall=Math.max(b+8,60);{const hi=!c&&b>180,z=hi?-58:c,px=a+(hi?0:c?-6:8);still(V(px,0,z),V(px,tall,z),3,mats.iron);still(V(px-20,1.5,z),V(px+20,1.5,z),2.6,mats.rub);if(hi)still(V(px,tall,z),V(px,tall,8),3,mats.iron)}
   if(k.rope){const j=V(),ro=['L','R'].map(q=>[q,rod(1.1,mats.sun)]);dyn.push(()=>{const m=mid(),d=an.clone().sub(m).normalize();j.copy(m).addScaledVector(d,k.rope===1?20:12);put(l,an,j);ro.forEach(([q,o])=>put(o,j,out.grip[q]))})}else dyn.push(()=>put(l,an,two?out.grip[side]:e.p==='clateral'?out.grip.R:mid()))}
  if(t==='lever'){const l=[1,-1].map(s=>[s,rod(1.8,mats.steel),rod(1.7,mats.rub)]);still(V(a,b,-56),V(a,b,30),2.6,mats.steel);still(V(a,0,-56),V(a,b+4,-56),3,mats.iron);still(V(a-22,1.5,-56),V(a+22,1.5,-56),2.6,mats.rub);dyn.push(()=>l.forEach(([s,o,h])=>{const g=out.grip[s>0?'R':'L'];put(o,V(a,b,s*28),V(g.x,g.y,g.z+s*8));put(h,V(g.x,g.y,g.z-8),V(g.x,g.y,g.z+8))}))}
  if(t==='levers'){const l=[1,-1].map(s=>[s,rod(1.8,mats.steel),rod(1.8,mats.rub),rod(1.8,mats.steel)]);still(V(-24,120,0),V(-24,168,0),3,mats.iron);dyn.push(()=>l.forEach(([s,o,h,c])=>{const g=out.grip[s>0?'R':'L'],sh=V(-2,168,s*18),el=V(g.x,168,g.z);put(o,V(-24,168,0),sh);put(c,sh,el);put(h,el,V(g.x,g.y-9,g.z))}))}
  if(t==='sled'){const o=add(rbox(4,40,58,2),mats.iron),pl=[-1].map(s=>{const c=add(new T.CylinderGeometry(15,15,6,36),mats.pink);c.rotation.x=Math.PI/2;return[s,c]}),r=[-1].map(s=>[s,rod(2,mats.steel)]);dyn.push(()=>{const f=out.ankle.R,d=out.shin;o.position.set(f.x+d.x*12,f.y+d.y*12,0);o.rotation.z=Math.PI/4;pl.forEach(([s,c])=>c.position.set(f.x+22,f.y+20,s*36))});r.forEach(([s,x])=>put(x,V(20,18,s*38),V(108,146,s*38)));still(V(108,0,-38),V(108,146,-38),3,mats.iron)}
  if(t==='shinpad'){const o=rod(5,mats.pad),l=rod(1.8,mats.steel);dyn.push(()=>{const f=out.ankle.R,d=out.shin,n=V(-d.y,d.x,0).multiplyScalar(a*10),c=f.clone().setZ(0).addScaledVector(d,-6).add(n);put(o,V(c.x,c.y,-18),V(c.x,c.y,18));put(l,V(out.kneeR.x,out.kneeR.y,-26),V(c.x,c.y,-19))})}
  if(t==='kneepads'){const o=[1,-1].map(s=>[s,add(rbox(16,16,4,3),mats.pad)]);dyn.push(()=>o.forEach(([s,m])=>{const k=out['knee'+(s>0?'R':'L')];m.position.set(k.x-7,k.y+1,k.z+s*a*9.5)}))}
  if(t==='thighpad'){const o=add(rbox(14,7,46,3),mats.pad),l=rod(2,mats.steel);dyn.push(()=>{const k=out.kneeR;o.position.set(k.x-5,k.y+10.500,0);put(l,V(k.x+20,1,0),V(k.x+2,k.y+10,0))})}
  if(t==='shoulderpads'){const o=[1,-1].map(s=>[s,add(rbox(22,7,9,3),mats.pad)]),l=rod(2.4,mats.steel);dyn.push(()=>{o.forEach(([s,m])=>m.position.set(out.sh.x+5,out.sh.y+10,s*17));put(l,V(40,0,0),V(40,out.sh.y+10,0))});const br=rod(2,mats.steel);dyn.push(()=>put(br,V(out.sh.x+14,out.sh.y+10,0),V(40,out.sh.y+10,0)));const cr=rod(2,mats.steel);dyn.push(()=>put(cr,V(out.sh.x+14,out.sh.y+10,-20),V(out.sh.x+14,out.sh.y+10,20)))}
  if(t==='tread'){const o=add(rbox(170,10,62,3),mats.rub);o.position.set(4,6.500,0);const s=add(rbox(160,1.4,46,.6),mats.iron);s.position.set(4,13,0);for(const z of[1,-1]){still(V(70,8,z*32),V(84,118,z*32),2.4,mats.steel);still(V(84,112,z*32),V(48,106,z*32),2,mats.steel)}const c=add(rbox(5,24,62,2),mats.iron);c.position.set(86,122,0);c.rotation.z=.35;const g=[];for(let i=0;i<5;i++){const m=add(rbox(2,1.600,46,.4),mats.pink);g.push(m)}dyn.push(t=>g.forEach((m,i)=>{const x=((i/5-t*.8)%1+1)%1;m.position.set(-72+x*150,13,0)}))}
  if(t==='bike'){const c=V(k.cr[0],k.cr[1]-8,0);still(V(-6,3,0),V(-8,80,0),3,mats.steel);const st=add(rbox(30,7,24,3),mats.pad);st.position.set(-6,85,0);still(V(-6,20,0),V(80,24,0),3.4,mats.iron);still(V(70,20,0),V(62,111,0),3,mats.steel);still(V(63,111,-26),V(63,111,26),1.8,mats.rub);const w=add(new T.TorusGeometry(22,3,12,48),mats.pink);w.position.set(78,28,0);const di=add(new T.CylinderGeometry(20,20,2,40),mats.iron);di.rotation.x=Math.PI/2;di.position.copy(w.position);for(const x of[-14,92])still(V(x,2,-26),V(x,2,26),2.6,mats.rub);
   const hub=add(new T.CylinderGeometry(8,8,6,24),mats.steel);hub.rotation.x=Math.PI/2;hub.position.copy(c);const cr=[1,-1].map(s=>[s,rod(1.6,mats.steel),add(rbox(11,2.4,9,1),mats.rub)]);dyn.push(()=>cr.forEach(([s,r,p])=>{const f=out.ankle[s>0?'R':'L'],x=V(f.x+7,f.y-J.footR.y,s*9);p.position.set(x.x,x.y,s*10);put(r,V(c.x+7,c.y-1,s*5),V(x.x,x.y,s*5))}))}
  if(t==='rail'){still(V(-40,26,0),V(130,26,0),3.4,mats.steel);still(V(-36,2,0),V(-36,26,0),2.4,mats.iron);still(V(-36,2,-18),V(-36,2,18),2.4,mats.rub);still(V(126,2,-24),V(126,2,24),2.4,mats.rub);const w=add(new T.CylinderGeometry(24,24,10,40),mats.iron);w.rotation.x=Math.PI/2;w.position.set(136,40,0);const f=add(rbox(4,28,40,1),mats.rub);f.position.set(102,30,0);f.rotation.z=-.7;const s=add(rbox(26,6,26,2.500),mats.pad);dyn.push(()=>s.position.set(out.hip.x-2,out.hip.y-13,0))}
 }
 const l=e.l;
 if(l==='bar'||l==='big'){const g=barbell(l==='big'||e.p==='dead',e.g==='bi'?120:172);dyn.push(()=>g.position.copy(mid()).setZ(0))}
 if(l==='bback'){const g=barbell(true);dyn.push(()=>g.position.copy(mid()).setZ(0))}
 if(l==='bhip'){const g=barbell(true);dyn.push(()=>g.position.copy(mid()).setZ(0))}
 if(l==='db'){if(k.one){const g=dumbbell();g.scale.setScalar(1.25);dyn.push(()=>{g.position.copy(mid()).setZ(0);if(e.p==='goblet')g.position.y-=e.g==='add'?8:6})}else{const g=[['L',dumbbell()],['R',dumbbell()]];if(e.p==='onerow')gear.remove(g.shift()[1]);dyn.push(()=>g.forEach(([s,o])=>{o.position.copy(out.grip[s]);o.quaternion.setFromUnitVectors(yv,out.ax[s])}))}}
 if(l==='bar0'&&!k.rope){const o=rod(1.5,mats.rub);dyn.push(()=>{const a=out.grip.L,b=out.grip.R,d=b.clone().sub(a).normalize().multiplyScalar(8);put(o,a.clone().sub(d),b.clone().add(d))})}
 if(l==='db0'||e.p==='clateral'){for(const s of l==='db0'?'LR':'R'){const o=rod(1.5,mats.rub);dyn.push(()=>put(o,out.grip[s].clone().addScaledVector(out.ax[s],-7),out.grip[s].clone().addScaledVector(out.ax[s],7)))}}
 if(l==='pb'){still(V(4,216,-62),V(4,216,62),1.7,mats.steel);for(const z of[-62,62]){still(V(4,0,z),V(4,220,z),3,mats.iron);still(V(-26,2,z),V(34,2,z),2.8,mats.rub)}}
 if(l==='wheel'){const w=add(new T.CylinderGeometry(9.5,9.5,5,36),mats.rub),r=rod(1.6,mats.pink);w.rotation.x=Math.PI/2;dyn.push(()=>{const m=mid();w.position.set(m.x,9.5,0);put(r,V(m.x,9.5,-17),V(m.x,9.5,17))})}
 if(k.band){const o=rod(.9,mats.sun);dyn.push(()=>put(o,out.grip.L,out.grip.R))}
}
function apply(p,time){solve(cur,p,time);for(const n of B.bones){bone[n].o.position.copy(bone[n].p);bone[n].o.quaternion.copy(bone[n].q)}dyn.forEach(f=>f(time))}
function use(id,e){if(id===key)return;key=id;uni.uG.value=0;cur=P3[id]||P3[e.p]||P3.stand;const on=new Set(e.m.split(' ').flatMap(m=>MAP[m]||[m])),w=0;TH.forEach((t,g)=>act[g]=on.has(t)?1:0);build(e,cur);
 ends(cur);const pts=[],ad=v=>pts.push(v.clone());for(const[p,t]of[[0,0],[.5,.25],[1,.5],[.5,.75]]){solve(cur,p,t);for(const n of['handL','handR','f23L','f23R','footL','footR','toeL','toeR','shinL','shinR','pelvis','armL','armR'])ad(bone[n].p);for(const y of[8,20])for(const x of[-8,10])ad(child('head','head').add(V(x,y,0).applyQuaternion(bone.head.q)));for(const s of'LR'){ad(out.grip[s]);ad(bone['foot'+s].p.clone().add(V(0,-9,0)));ad(bone['toe'+s].p.clone().add(V(9,0,0).applyQuaternion(bone['toe'+s].q)))}if(['bar','bback','bhip','big'].includes(e.l)){const g=out.grip.R,R=e.g==='bi'?48:66;for(const z of[-R,R])for(const y of[-15,15])ad(V(g.x,g.y+y,z))}}frame0.pts=pts;frame0.az=(cur.az||38)*rad}
function shot(w,h,pr,p,t,y,pad){if(!tile&&(w!==W||h!==Hh||ren.getPixelRatio()!==pr)){W=w;Hh=h;ren.setPixelRatio(pr);ren.setSize(w,h,false)}apply(p,t);const el=.17,tn=Math.tan(27*rad/2),asp=w/h,view=az=>{const f=V(Math.cos(el)*Math.sin(az),Math.sin(el),Math.cos(el)*Math.cos(az)),r=V(Math.cos(az),0,-Math.sin(az)),u=V().crossVectors(f,r);return{f,r,u}};
 // fit the camera to the points the movement really covers
 const q=view(frame0.az),ex=v=>{let a=1e9,b=-1e9;for(const p of frame0.pts){const d=p.dot(v);if(d<a)a=d;if(d>b)b=d}return[a,b]},X=ex(q.r),Y=ex(q.u),Z=ex(q.f),c=V().addScaledVector(q.r,(X[0]+X[1])/2).addScaledVector(q.u,(Y[0]+Y[1])/2).addScaledVector(q.f,(Z[0]+Z[1])/2),D=Math.max((Y[1]-Y[0])/2/tn,(X[1]-X[0])/2/tn/asp)*1.12*pad+(Z[1]-Z[0])*.32,n=view(frame0.az+y);
 cam.aspect=asp;cam.position.copy(c).addScaledVector(n.f,D);cam.lookAt(c);cam.updateProjectionMatrix();render()}
const cache={};let mapC,mapK;
window.Fig3D={P3,f:0,tier:()=>tier,az:id=>((P3[id]||P3[(window.EXP||{})[id]]||{}).az||38)*rad,load:async()=>{const q=await fetch('muscle.gz');if(!q.ok)throw 0;let b=await q.arrayBuffer();if(new Uint8Array(b,0,2)[0]===31)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();const n=new DataView(b).getUint32(0,true);tex={b,h:JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o:4+n};return Fig3D.ready()},ready:()=>{if(!tex)return false;if(!ok)try{init()}catch(e){return false}return true},el:()=>ren.domElement,yaw:v=>v==null?yaw:yaw=v,down:id=>!!(P3[id]||{}).dn,loop:(id)=>{const k=P3[id]||{};return!!(k.gait||k.spin||k.ac)},
 draw(id,e,w,h,p,t){watch();use(id,e);shot(w,h,sharp(w,h),p,t,yaw,w<h*1.05?1.13:1)},
 thumb(id,e){if(!cache[id]){use(id,e);ct.stale=true;const cv=ren.domElement,fits=W&&cv.width>=220&&cv.height>=190,pr=ren.getPixelRatio();
   if(fits){tile=[220,190];ren.setViewport(0,0,220/pr,190/pr);ren.setScissor(0,0,220/pr,190/pr);ren.setScissorTest(true)}lastK=null;shot(220,190,1,.8,.1,0,1.02);
   const c=document.createElement('canvas');c.width=220;c.height=190;c.getContext('2d').drawImage(cv,0,fits?cv.height-190:0,220,190,0,0,220,190);if(fits){tile=null;ren.setScissorTest(false);ren.setViewport(0,0,W,Hh)}cache[id]=c}return cache[id]},
 // Front and back of the body, greyed out, with each muscle lit by how much it was trained (0 to 1).
 map(w){const k=TH.map(t=>(w[t]||0).toFixed(2)).join();if(mapC&&mapK===k)return mapC;use('map',{p:'map',m:'',l:'',g:''});uni.uG.value=1;floor.visible=false;TH.forEach((t,g)=>act[g]=w[t]||0);
  const c=document.createElement('canvas');c.width=680;c.height=600;const x=c.getContext('2d');[0,Math.PI].forEach((y,i)=>{shot(340,600,1,0,0,y,1);x.drawImage(ren.domElement,i*340,0)});floor.visible=true;key=null;mapK=k;return mapC=c},
 // One film frame with a free camera. load slides the plates on, rain fills the air with plates.
 film(o,w,h){if(!w||!h)return;watch();const k='f:'+o.id;if(key!==k){FILM=true;key=null;use(o.id,o.e);FILM=false;key=k}uni.uG.value=o.grey||0;if(o.mus)TH.forEach((t,g)=>act[g]=o.mus[t]||0);
  const N=4;for(const[p,s,z,i]of ring){const a=Math.min(1,Math.max(0,(o.load??1)*N-i)),q=1-(1-a)**3;p.visible=a>0;p.position.z=s*(z+(1-q)*190);p.rotation.y=(1-q)*5}
  if(o.rain!=null&&!flock){flock=new T.Group();const m=[mats.bumpA,mats.bumpB,mats.bumpC,mats.bumpD,mats.iron];for(let i=0;i<26;i++){const x=plate([22.5,15,10][i%3],[6,5,4][i%3],m[i%5],flock);x.traverse(o=>o.castShadow=o.receiveShadow=false);x.userData=[i*2.399,95+(i*47%150),(i*83%100)/100,.5+(i*31%10)/14]}scene.add(flock)}
  if(flock){flock.visible=o.rain!=null;if(flock.visible)for(const x of flock.children){const[a,r,y,v]=x.userData;x.position.set(Math.cos(a)*r,330-((y+o.rain*v*.32)%1)*400,Math.sin(a)*r);x.rotation.set(o.rain*v*2+a,a*3+o.rain*v,0);x.scale.setScalar(Math.max(.001,Math.min(1,(x.position.y-60)/45)))}}
  floor.visible=o.floor!==0;const sx=w>=900?(o.side??.17):0,sy=w>=900?0:(o.up??.07);cam.setViewOffset(w,h,-sx*w,sy*h,w,h);const pr=sharp(w,h);
  if(o.fit)shot(w,h,pr,o.p,o.t,o.yaw||0,w<h?1.3:1.25);
  else{if(w!==W||h!==Hh||ren.getPixelRatio()!==pr){W=w;Hh=h;ren.setPixelRatio(pr);ren.setSize(w,h,false)}apply(o.p,o.t||0);const A=w/h,D=o.dist*(A<1?Math.min(1.5,.62/A):1),c=V(0,o.ty,0);cam.fov=o.fov;cam.aspect=A;cam.position.set(Math.cos(o.el)*Math.sin(o.az)*D,Math.max(6,o.ty+Math.sin(o.el)*D),Math.cos(o.el)*Math.cos(o.az)*D);cam.lookAt(c);cam.updateProjectionMatrix();render();cam.fov=27}
  if(flock)flock.visible=false;floor.visible=true;cam.clearViewOffset()},
 low(id,e,p,t=0){use(id,e);apply(p,t);body.updateMatrixWorld(true);scene.updateMatrixWorld(true);body.skeleton.update();let m=1e9,w;const v=V();for(let i=0;i<tex.h.v;i++){v.fromBufferAttribute(geo.attributes.position,i);body.boneTransform(i,v);if(v.y<m){m=v.y;w=B.bones[geo.attributes.skinIndex.getX(i)]}}return[+m.toFixed(1),w]}};
})();
