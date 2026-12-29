// ---------- Figure ----------
const L={t:52,u:27,f:26,th:38,sh:38},rad=Math.PI/180,mix=(a,b,p)=>a+(b-a)*p;
const ik=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;const ux=dx/d,uy=dy/d;d=Math.min(l1+l2-.5,Math.max(Math.abs(l1-l2)+.5,d));const c=(l1*l1+d*d-l2*l2)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-c*c))*s;return[[a[0]+ux*c+uy*h,a[1]+uy*c-ux*h],[a[0]+ux*d,a[1]+uy*d]]};
const f1=v=>v.toFixed(1),ln=(a,b,w,c)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
ci=(p,r,c,x='')=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" ${x}/>`;
const W='#fff',FAR='#e9ecee',HOT='#e5392c',DK='#1d2023',ST='#6d757c';
const side=(a,b,o,t0=.2,t1=.8)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,n=[dy/d*o,-dx/d*o];return[[mix(a[0],b[0],t0)+n[0],mix(a[1],b[1],t0)+n[1]],[mix(a[0],b[0],t1)+n[0],mix(a[1],b[1],t1)+n[1]]]};
const db=(p)=>`<rect x="${f1(p[0]-11)}" y="${f1(p[1]-6)}" width="7" height="12" rx="2" fill="${DK}"/><rect x="${f1(p[0]+4)}" y="${f1(p[1]-6)}" width="7" height="12" rx="2" fill="${DK}"/>`+ln([p[0]-5,p[1]],[p[0]+5,p[1]],3,DK);
const plate=(p,r=15)=>ci(p,r,DK)+ci(p,r-5,'none',`stroke="${ST}" stroke-width="1.5"`)+ci(p,3,ST);
function draw(e,p){
 const k=P[e.p],m=e.m.split(' '),h=x=>m.includes(x);let o=`<path d="M0 179H260" stroke="#ffffff66" stroke-width="2"/>`,over='';
 if(k.v==='f'){
  let [hy,hx,hh,fx]=k.a.map((v,i)=>mix(v,k.b[i],p)),sy=hy-52,cx=130;if(k.arc){const a=mix(8,172,p)*rad;hx=17+52*Math.sin(a);hh=sy+52*Math.cos(a)}
  for(const s of[1,-1]){const q=a=>[cx+s*a[0],a[1]],S=[17,sy],[E,H]=ik(S,[hx,hh],L.u,L.f,1),hip=[8,hy],[K,F]=k.seat?[[fx,hy+16],[fx,174]]:ik(hip,[fx,174],L.th,L.sh,.2);if(k.seat&&s===1)o+=ln([cx-20,hy+8],[cx+20,hy+8],10,DK)+ln([cx-14,hy],[cx-14,hy-54],8,DK)+ln([cx+14,hy],[cx+14,hy-54],8,DK);
   for(const r of k.pr||[])if(r[0]==='bd')over+=ln([cx,hh],q(H),2.5,HOT);else o+=ln([cx+s*r[1],r[2]],q(H),1.5,ST);
   o+=ln(q(hip),q(K),13,W)+ln(q(K),q(F),10,W)+ln(q(F),[cx+s*(fx+6),177],7,W);
   over+=ln(q(S),q(E),9,W)+ln(q(E),q(H),8,W);
   if(h('abd'))over+=ci([cx+s*13,hy+1],6,HOT)+ci([cx+s*(fx+10),hy+14],5,DK);if(h('add'))over+=ln(q([mix(8,fx,.25)-3,hy+6]),q([mix(8,fx,.8)-3,hy+15]),5,HOT)+ci([cx+s*(fx-9),hy+14],5,DK);
   if(h('shoulder'))over+=ci(q(S),7,HOT);
   if(h('chest'))over+=`<ellipse cx="${cx+s*8}" cy="${sy+13}" rx="8" ry="6.5" fill="${HOT}"/>`;
   if(e.l==='db')over+=db(q(H));else over+=ci(q(H),4,DK)}
  return o+`<path d="M${cx-17} ${sy}H${cx+17}L${cx+9} ${hy}H${cx-9}Z" fill="${W}" stroke="${W}" stroke-width="10" stroke-linejoin="round"/>`+ln([cx,sy],[cx,sy-10],8,W)+ci([cx,sy-19],11,W)+over}
 const v=k.a.map((x,i)=>mix(x,k.b[i],p));let hip=[v[0],v[1]],t=v[2]*rad,u=[Math.sin(t),-Math.cos(t)],fr=[-u[1],u[0]],S=[hip[0]+L.t*u[0],hip[1]+L.t*u[1]];
 let T=k.r?[S[0]+fr[0]*v[3]+u[0]*v[4],S[1]+fr[1]*v[3]+u[1]*v[4]]:[v[3],v[4]],Ft=[v[5],v[6]],F2=k.f2&&[mix(k.f2[0][0],k.f2[1][0],p),mix(k.f2[0][1],k.f2[1][1],p)];
 if(k.ac){const a=k._a||-.6;T=[S[0]+52*Math.cos(a),S[1]+52*Math.sin(a)]}
 if(k.spin){const a=(k._a||0);Ft=[128+13*Math.cos(a),150+13*Math.sin(a)];F2=[128-13*Math.cos(a),150-13*Math.sin(a)]}
 const [E,H]=ik(S,T,L.u,L.f,k.es||-1),[K,F]=ik(hip,Ft,L.th,L.sh,1);
 const toe=(kn,f,own)=>{if(own&&k.toe)return k.toe;if(k.toe)return[f[0]+6,f[1]+8];if(k.nt)return[f[0]+6,f[1]+7];if(f[1]>164||k.spin)return[f[0]+13,f[1]+3];const d=Math.hypot(f[0]-kn[0],f[1]-kn[1])||1;return[f[0]+(f[1]-kn[1])/d*13,f[1]-(f[0]-kn[0])/d*13]};
 for(const r of k.pr||[]){const c=r[0];
  if(c==='b')o+=ln([r[1],r[2]],[r[3],r[4]],8,DK);if(c==='p')o+=ln([r[1],r[2]],[r[3],r[4]],4,DK);
  if(c==='c')o+=ln([r[1],r[2]],H,1.8,ST)+ci([r[1],r[2]],5,DK);if(c==='w')o+=ci([r[1],r[2]],20,'none',`stroke="${DK}" stroke-width="5"`);
  if(c==='p2')o+=ln([r[1],r[2]],[r[1],178],5,DK)+ln([r[1],r[2]],H,4,DK);
  if(c==='fp')o+=ln([F[0]-14,F[1]-20],[F[0]+18,F[1]+18],7,DK)+ln([F[0]+4,F[1]],[190,48],3,DK)}
 if(e.l==='pb')o+=ln([90,-8],[170,-8],5,DK);
 if(F2){const[k2,f]=ik(hip,F2,L.th,L.sh,1);o+=ln(hip,k2,12,FAR)+ln(k2,f,9,FAR)+ln(f,toe(k2,f),6,FAR)}
 if(k.h2){const[e2,q]=ik(S,[mix(k.h2[0][0],k.h2[1][0],p),mix(k.h2[0][1],k.h2[1][1],p)],L.u,L.f,-1);o+=ln(S,e2,8,FAR)+ln(e2,q,7,FAR)}
 const hi=(on,a,b,off,w=5,x=.2,y=.8)=>{if(on){const[q,r]=side(a,b,off,x,y);o+=ln(q,r,w,HOT)}};
 if(e.l==='bback')o+=plate([S[0]-fr[0]*7+u[0]*2,S[1]-fr[1]*7+u[1]*2]);
 o+=ln(hip,K,14,W)+ln(K,F,11,W)+ln(F,toe(K,F,1),7,W)+(k.cv?`<path d="M${f1(hip[0])} ${f1(hip[1])}Q${f1((hip[0]+S[0])/2)} ${f1((hip[1]+S[1])/2-2*mix(k.cv[0],k.cv[1],p))} ${f1(S[0])} ${f1(S[1])}" fill="none" stroke="${W}" stroke-width="18" stroke-linecap="round"/>`:ln(hip,S,18,W))+ln(S,[S[0]+u[0]*12,S[1]+u[1]*12],8,W)+ci([S[0]+u[0]*20+fr[0]*2,S[1]+u[1]*20+fr[1]*2],11,W);
 hi(h('quad'),hip,K,4);hi(h('ham'),hip,K,-4);hi(h('calf'),K,F,-3,5,.1,.55);
 if(!k.cv){hi(h('abs'),hip,S,-6,6,.08,.55);hi(h('chest'),hip,S,-6,7,.66,.9);hi(h('back'),hip,S,6,7,.45,.92)}
 if(h('glute'))o+=ci([hip[0]-fr[0]*5,hip[1]-fr[1]*5],7,HOT);
 o+=`<g stroke="none">`+ln(S,E,11.5,'#f8c51c')+ln(S,E,9,W)+ln(E,H,8,W);
 hi(h('bi'),S,E,2,5);hi(h('tri'),S,E,-2,5);if(h('shoulder')||h('rear'))o+=ci(S,6.5,HOT);
 if(e.l==='bar')o+=plate(H);if(e.l==='big')o+=plate([H[0],H[1]+4],20);if(e.l==='db')o+=db(H);if(e.l==='bar0')o+=ci(H,5,DK);if(e.l==='wheel')o+=plate([H[0],H[1]],12);
 if(e.l==='bhip')o+=plate([hip[0]+fr[0]*13,hip[1]+fr[1]*13],15);
 if((k.pr||[]).some(r=>r[0]==='pad'))o+=ci([F[0]+(e.p==='legext'?4:-2),F[1]+(e.p==='legext'?-7:7)],6,DK);
 return o+'</g>'}
const svg=(e,p,id='')=>`<svg ${id} viewBox="0 -28 260 220" role="img" aria-label="${e.n} demonstration">${draw(e,p)}</svg>`;

