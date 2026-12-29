// ---------- Liquid glass ----------
// A drop of glass sits behind the chosen button and slides to the next one. Screens are redrawn on every tap, so it remembers where it was.
const drops=new Map();
function drop(box,id){const b=box.querySelector('[aria-pressed=true]');let d=box.querySelector('.blob');if(!b||!b.offsetWidth){d?.remove();drops.delete(id);return}
 const at=[b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight],was=drops.get(id),put=([x,y,w,h])=>{d.style.cssText+=`;transform:translate(${x}px,${y}px);width:${w}px;height:${h}px`};
 const fresh=!d;if(fresh){d=document.createElement('i');d.className='blob';box.prepend(d);d.style.transition='none';put(was||at);d.offsetWidth;d.style.transition=''}
 put(at);drops.set(id,at);
 if(was&&was[0]!==at[0]&&!calm)d.animate([{scale:'1 1'},{scale:'1.12 .82',offset:.35},{scale:'.97 1.06',offset:.7},{scale:'1 1'}],{duration:480,easing:'ease-out'})}
function dropAll(){drop($('nav'),'nav');document.querySelectorAll('.seg2').forEach((b,i)=>drop(b,ui.tab+i))}
// In Chrome and Edge the edge of the glass also bends the page behind it, like a lens. Safari can't, and gets the blur alone.
const LENS=!!navigator.userAgentData?.brands?.some(b=>b.brand==='Chromium');
function lens(el,id){if(!LENS)return;const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h||el.dataset.lens===w+'x'+h)return;el.dataset.lens=w+'x'+h;
 // Red pushes sideways and green up or down, strongest at the rim. Half scale is plenty for something this smooth.
 const c=document.createElement('canvas'),W=c.width=w>>1,H=c.height=h>>1,x=c.getContext('2d'),m=x.createImageData(W,H),r=Math.min(H/2,parseFloat(getComputedStyle(el).borderRadius)/2||0),E=9;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const px=i+.5-W/2,py=j+.5-H/2,qx=Math.abs(px)-(W/2-r),qy=Math.abs(py)-(H/2-r),a=Math.max(qx,0),b=Math.max(qy,0),l=Math.hypot(a,b),d=r-l-Math.min(Math.max(qx,qy),0),k=Math.max(0,1-Math.max(0,d)/E)**2;
  let nx=l?a/l:qx>qy?1:0,ny=l?b/l:qx>qy?0:1;const o=(j*W+i)*4;m.data[o]=128-Math.sign(px)*nx*k*127;m.data[o+1]=128-Math.sign(py)*ny*k*127;m.data[o+2]=128;m.data[o+3]=255}
 x.putImageData(m,0,0);let s=$('lenses');if(!s){document.body.insertAdjacentHTML('beforeend','<svg id="lenses" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>');s=$('lenses')}
 $('lens-'+id)?.remove();s.insertAdjacentHTML('beforeend',`<filter id="lens-${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="m" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter>`);
 el.style.setProperty('--lens',`url(#lens-${id})`);el.classList.add('lens')}
function glassUp(){dropAll();const wide=innerWidth>=900,n=document.querySelector('.nv,.ahd');if(n)lens(n,'top');if(!document.querySelector('.dock').hidden)lens(wide?$('nav'):document.querySelector('.dock>div'),wide?'nav':'dock')}
addEventListener('resize',()=>{drops.clear();document.querySelectorAll('.blob').forEach(b=>b.remove());document.querySelectorAll('.lens').forEach(e=>{e.classList.remove('lens');delete e.dataset.lens});glassUp()});
document.fonts?.ready.then(()=>{document.querySelectorAll('.blob').forEach(b=>b.remove());drops.clear();glassUp()});
// The rest timer makes the bar taller, so its lens has to be cut again.
new ResizeObserver(()=>glassUp()).observe(document.querySelector('.dock>div'));
