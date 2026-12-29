import os
HERE=os.path.dirname(os.path.abspath(__file__));OUT=HERE+'/out/';os.makedirs(OUT+'reel',exist_ok=True)
from playwright.sync_api import sync_playwright
import json,urllib.request as U
from PIL import Image
API='https://athletic-fit-accounts.guest0070.workers.dev'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);er=[];off=[False];shots=[]
    def ctx(w=390,h=844,dark=False):
        c=b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light');g=c.new_page()
        g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' and 'status of 4' not in m.text and 'ERR_FAILED' not in m.text else None)
        def h2(r):
            if off[0]:return r.abort()
            q=r.request;x=U.Request(q.url.replace(API,'http://localhost:8124'),q.post_data_buffer,{k:v for k,v in q.headers.items()}|{'Origin':'http://localhost:8123'},method=q.method)
            try:z=U.urlopen(x);s=z.status
            except U.HTTPError as e:z=e;s=e.code
            r.fulfill(status=s,headers=dict(z.headers.items()),body=z.read())
        g.route(API+'/**',h2);g.goto('http://localhost:8123/');g.wait_for_timeout(3000)
        if g.locator('[data-film=skip]').count():g.evaluate("document.querySelector('[data-film=skip]').click()");g.wait_for_timeout(1100)
        return g
    def shot(g):f=OUT+f'a{len(shots)}.png';g.wait_for_timeout(900);g.screenshot(path=f);shots.append(f);assert g.evaluate('document.documentElement.scrollWidth')<=g.viewport_size['width']
    def sign(g,n,pw,code=None):
        g.fill('#au',n);g.fill('#ap',pw)
        if code:g.fill('#ac',code)
        g.click('#ago');g.wait_for_timeout(2500)
    def logset(g,ex='20',w='30'):
        g.click('#nav [data-tab=home]');g.click('[data-day="1"]');g.click('#start');g.click('[data-seg=l]');g.click(f'[data-open="{ex}"]');g.fill(f'#w{ex}-0',w);g.click('[data-tick="0"]');g.wait_for_timeout(1500);g.click('#back')
    sets=lambda g:g.evaluate("()=>{const a=JSON.parse(localStorage['afit-acct']||'null');const s=JSON.parse(localStorage['athletic-fit-v1'+(a?':'+a.id:'')]||'{}');return Object.values(s.ses||{}).flatMap(x=>Object.values(x.ex)).flatMap(x=>x.s.filter(q=>q.d).map(q=>x.k+q.w))}")
    A=ctx();shot(A);sign(A,'as','x');print('short:',A.inner_text('#anote'))
    A.click('[data-acc=guest]');logset(A);print('guest',sets(A));A.click('#nav [data-tab=home]');A.evaluate("document.querySelector('[data-tab=setup]').click()");shot(A)
    A.click('[data-acc=up]');sign(A,'Divyansh','correct horse 9');code=A.inner_text('#rc');shot(A);print('code',len(code));A.click('[data-acc=saved]');shot(A);print('carried over',sets(A),A.locator('[data-plan=close]').click(),[k for k in A.evaluate('Object.keys(localStorage)')])
    B=ctx(dark=True);B.click('[data-acc=in]');sign(B,'divyansh','wrong pass');print('wrong:',B.inner_text('#anote'));sign(B,'divyansh','correct horse 9');print('phone 2 has',sets(B));shot(B)
    F=ctx();sign(F,'friend','another pass 1');F.click('[data-acc=saved]');print('friend starts empty',sets(F));logset(F,'21','12');print('friend',sets(F),'| divyansh',sets(A))
    off[0]=True;logset(B,'22','8');print('offline',sets(B));B.reload();B.wait_for_timeout(2500);print('offline reload',sets(B));off[0]=False;B.reload();B.wait_for_timeout(3000);A.reload();A.wait_for_timeout(3000);print('synced to phone 1',sets(A))
    A.evaluate("document.querySelector('[data-tab=setup]')?.click()");A.click('[data-acc=out]');A.wait_for_timeout(1500);print('signed out',A.inner_text('h1'),A.evaluate('Object.keys(localStorage)'))
    A.click('[data-acc=re]');sign(A,'divyansh','brand new pass',code.lower());print('reset',A.inner_text('h1'));A.click('[data-acc=saved]');A.wait_for_timeout(800);print(sets(A))
    B.reload();B.wait_for_timeout(2500);print('phone 2 after reset:',B.inner_text('h1'),B.inner_text('#anote'))
    F.click('#nav [data-tab=home]');F.evaluate("document.querySelector('[data-tab=setup]').click()");F.click('[data-acc=del]');F.fill('#dp','nope');F.click('#adel button');F.wait_for_timeout(1500);print(F.inner_text('#anote'));F.fill('#dp','another pass 1');F.click('#adel button');F.wait_for_timeout(1800);print(F.inner_text('#anote'))
    N=ctx(320,568);shot(N)
    print('3d',N.evaluate("document.body.classList.contains('d3')"),'errors',er)
    o=Image.new('RGB',(390*len(shots),844),'gray')
    for i,f in enumerate(shots):o.paste(Image.open(f),(390*i,0))
    o.save(OUT+'a.png')
