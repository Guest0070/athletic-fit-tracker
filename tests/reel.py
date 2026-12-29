import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
# Films the opening frame by frame on a virtual clock, so the clip is smooth whatever this machine's speed.
import sys
from playwright.sync_api import sync_playwright
part,parts=int(sys.argv[1]),int(sys.argv[2]);FPS=30
# time in seconds -> how far the page is scrolled
K=[(0,0),(1.5,0),(3.6,.135),(4.4,.17),(5.2,.222),(8.0,.37),(9.4,.445),(10.0,.468),(13.2,.65),(13.4,.666),(17.6,.862),(18.6,.9),(20,.985),(22.3,1)]
def S(t):
    for (a,x),(b,y) in zip(K,K[1:]):
        if t<=b:return x+(y-x)*(t-a)/(b-a)
    return 1
N=int(sys.argv[3]) if len(sys.argv)>3 else int(22.3*FPS)
INIT="""(()=>{let now=0,q=[];window.requestAnimationFrame=f=>{q.push(f);return q.length};performance.now=()=>now;
window.__idle=()=>{const r=q.splice(0);for(const f of r)f(now)};
window.__step=dt=>{now+=dt;const r=q.splice(0);for(const f of r)f(now);document.getAnimations().forEach(a=>{try{a.pause();a.__t=(a.__t||0)+dt;a.currentTime=a.__t}catch(e){}})}})()"""
GO="([s,dt])=>{scrollTo(0,s*(document.documentElement.scrollHeight-innerHeight));__step(dt/2);__step(dt/2)}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':432,'height':768},device_scale_factor=2.5);g=c.new_page();g.add_init_script(INIT);g.goto('http://localhost:8123/#intro')
    for _ in range(80):
        g.wait_for_timeout(150)
        if g.evaluate("document.body.classList.contains('d3')"):break
    g.add_style_tag(content=".ftop button,.film i.pr{display:none!important}")
    g.evaluate("()=>{document.getAnimations().forEach(a=>a.pause());const c=document.querySelector('.cap .cta');c.textContent='guest0070.github.io/athletic-fit-tracker';c.style.fontSize='14px';document.querySelectorAll('.cap p')[0].textContent='Every rep moves with your thumb.';const w=document.getElementById('fw');w.innerHTML=w.innerHTML}")
    a,z=N*part//parts,N*(part+1)//parts
    if a:
        # settle the clock and camera for the point where this part begins
        w=max(0,a-25);g.evaluate("t=>{for(let i=0;i<t;i++)__step(33.333)}",0)
        for i in range(w,a):g.evaluate(GO,[S(i/FPS),(1000/FPS) if i>w else 1000/FPS])
    for i in range(a,z):
        g.evaluate(GO,[S(i/FPS),1000/FPS]);g.evaluate("t=>{const b=x=>{const c=1.70158,y=x-1;return 1+(c+1)*y*y*y+c*y*y};document.querySelectorAll('#fw span').forEach((e,i)=>{const u=Math.min(1,Math.max(0,(t-.08-i*.05)/.5)),k=b(u);e.style.animation='none';e.style.transform=u>=1?'none':`translateY(${-(1-k)*innerHeight*.6}px) rotate(${(1-k)*((i*37%50)-25)}deg)`})}",i/FPS);g.screenshot(path=f'{OUT}reel/{i:04d}.jpg',type='jpeg',quality=93)
    b.close()
